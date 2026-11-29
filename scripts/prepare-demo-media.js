'use strict';
const fs=require('node:fs/promises');
const path=require('node:path');
const crypto=require('node:crypto');
const {spawn}=require('node:child_process');

const ROOT=path.resolve(__dirname,'..');
const DEMO_ROOT=path.join(ROOT,'public','demo');
const POSTER_ROOT=path.join(DEMO_ROOT,'media-posters');
const ffmpeg=process.env.FFMPEG_PATH||'ffmpeg';

function execute(command,parameters){
  return new Promise((resolve,reject)=>{
    const child=spawn(command,parameters,{windowsHide:true,stdio:['ignore','ignore','pipe']});
    let stderr='';
    child.stderr.setEncoding('utf8').on('data',chunk=>{stderr+=chunk});
    child.once('error',reject);
    child.once('close',code=>code===0?resolve():reject(new Error(`${path.basename(command)} exited ${code}: ${stderr.trim()}`)));
  });
}
const hash=buffer=>crypto.createHash('sha256').update(buffer).digest('hex');
async function findVideos(dir){
  const found=[];
  for(const entry of await fs.readdir(dir,{withFileTypes:true})){
    const file=path.join(dir,entry.name);
    if(entry.isDirectory()&&entry.name!=='media-posters')found.push(...await findVideos(file));
    else if(entry.isFile()&&path.extname(entry.name).toLowerCase()==='.mp4')found.push(file);
  }
  return found;
}
async function extractInline(slug){
  const htmlPath=path.join(DEMO_ROOT,slug,'index.html');
  let html=await fs.readFile(htmlPath,'utf8');
  const pattern=/<video\b([^>]*?)\bsrc=(["'])data:video\/mp4;base64,([^"']+)\2([^>]*)>/i;
  const match=pattern.exec(html);
  if(!match)return false;
  const video=Buffer.from(match[3],'base64');
  if(video.length<1024||video.subarray(4,8).toString('ascii')!=='ftyp')throw new Error(`Invalid inline MP4 in ${slug}/index.html`);
  const digest=hash(video),filename=`inline-${digest.slice(0,12)}.mp4`;
  const mediaDir=path.join(DEMO_ROOT,slug,'media');
  await fs.mkdir(mediaDir,{recursive:true});
  const destination=path.join(mediaDir,filename);
  try{
    const current=await fs.readFile(destination);
    if(hash(current)!==digest)throw new Error(`Refusing to overwrite different media at ${destination}`);
  }catch(error){
    if(error.code!=='ENOENT')throw error;
    await fs.writeFile(destination,video,{flag:'wx'});
  }
  const src=`/demo/${slug}/media/${filename}`;
  const poster=`/demo/media-posters/demo-${digest.slice(0,12)}.webp`;
  const opening=match[0].replace(match[0].match(/\bsrc=(["'])data:video\/mp4;base64,[^"']+\1/i)[0],`src="${src}"`);
  const updated=html.slice(0,match.index)+opening+html.slice(match.index+match[0].length);
  await fs.writeFile(htmlPath,updated);
  console.log(`${slug}: extracted ${video.length} inline bytes to ${src}`);
  return true;
}
async function createPoster(source,destination){
  const temp=destination+`.${process.pid}.tmp.webp`;
  try{
    await execute(ffmpeg,['-hide_banner','-loglevel','error','-y','-ss','1','-i',source,'-map','0:v:0','-frames:v','1','-vf',"scale=w='min(960,iw)':h='min(540,ih)':force_original_aspect_ratio=decrease:force_divisible_by=2",'-c:v','libwebp','-quality','74','-compression_level','6',temp]);
    await fs.rename(temp,destination);
  }catch(error){await fs.rm(temp,{force:true});throw error}
}
async function main(){
  const extracted=[];
  for(const slug of ['kolibri-studio','pardus-studio'])if(await extractInline(slug))extracted.push(slug);
  await fs.mkdir(POSTER_ROOT,{recursive:true});
  const posters={};
  for(const source of await findVideos(DEMO_ROOT)){
    const relative=path.relative(DEMO_ROOT,source).split(path.sep).join('/');
    const bytes=await fs.readFile(source),digest=hash(bytes),name=`demo-${digest.slice(0,12)}.webp`;
    const destination=path.join(POSTER_ROOT,name);
    try{await fs.access(destination)}catch{await createPoster(source,destination)}
    posters[relative]=`/demo/media-posters/${name}`;
  }
  const manifestPath=path.join(POSTER_ROOT,'manifest.json'),temp=manifestPath+'.tmp';
  await fs.writeFile(temp,JSON.stringify({version:1,posters},null,2)+'\n');
  await fs.rename(temp,manifestPath);
  console.log(`Generated ${Object.keys(posters).length} demo posters; extracted ${extracted.length} inline videos.`);
}
main().catch(error=>{console.error('Demo media preparation failed:',error.message);process.exitCode=1});

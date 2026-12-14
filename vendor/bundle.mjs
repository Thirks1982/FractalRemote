// node vendor/bundle.mjs /path/to/forgefx-midi
import {readFileSync,writeFileSync} from 'node:fs'
import {stripTypeScriptTypes} from 'node:module'
let src='// Adapted from ForgeFX MIDI, Copyright 2026 Stephen Staker. Apache-2.0. See vendor/LICENSE and NOTICE. Read-only FM3 subset, transpiled and wrapped.\nconst FM3File=(()=>{\n'
function part(path,keys,end){
 let code=readFileSync(process.argv[2]+'/src/'+path+'.ts','utf8')
 if(end)code=code.slice(0,code.indexOf(end))
 code=stripTypeScriptTypes(code.replace(/^export type {.*$/gm,'').replace(/^import .*$/gm,'').replace(/^export /gm,''),{mode:'transform'}).replace(/^\s*$/gm,'').replace(/\n+/g,'\n').replace(/[ \t]+$/gm,'')
 src+='const {'+keys+'}=(()=>{\n'+code+'\nreturn {'+keys+'}})()\n'
}
part('shared/checksum','fractalChecksum','export function fixFrame')
part('gen3/fm3/rosters.generated','FM3_ROSTERS')
part('devices/gen3/gen3BodyTables','TYPE_BINARY_IDS','export const PARAM_MAPPINGS')
part('devices/gen3/presetHuffman','decodeRawPatch','export function encode16to3')
part('devices/gen3/presetDump','parsePresetDump,parsePresetBank','function buildMessage')
part('devices/gen3/presetBody','decodeGen3PresetDump')
writeFileSync('assets/fm3.js',src+'return {decodeGen3PresetDump,parsePresetBank,FM3_ROSTERS}})()\n')

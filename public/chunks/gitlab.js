import{$n as st,$r as ct,Af as T,Ai as rn,Ao as i,As as a,Au as o,Bi as s,Ci as c,Di as l,Dr as u,Er as d,Fl as f,Go as p,Hr as m,Ih as ee,Jr as te,Mc as h,Mi as ne,Mu as g,No as re,Ns as _,Nu as v,Oi as ie,Pu as ae,Px as y,Qn as oe,Qr as se,Qy as b,Rh as ce,Ro as x,Sb as le,Si as ue,Tf as de,Tr as et,Ui as tt,Ur as nt,Ux as rt,Wx as it,Xr as at,Yr as ot,Zn as e,Zr as S,Zy as C,_b as t,ai,ar,ci,di,dr,dv as w,eS as nn,ei,er,fi as on,fr as sn,fu as cn,gb as ln,hb as n,hi as E,jf as D,ji as un,jo as dn,js as an,ju as tr,ki as nr,ko as rr,li,mi as ut,ni,oi,pb as cr,pi as O,pr as lr,ri,si as k,ti,ui as r,ur,vr as or,wb as tn,wr as ii,xi as lt,xp as sr,zh as si}from"./assets/shared-modules-CVI3Q2s8.js";import{A as dt,F as ir,I as ui,L as en,M as ea,N as ta,O as na,P as ra,R as ia,T as aa,V as oa,W as sa,d as ca,f as la,h as ua,i as da,j as eo,l as to,m as no,n as ro,p as io,r as ao,s as oo,t as so,x as co,y as lo,z as uo}from"./assets/workflow-reads-N8y9-dNE.js";import{t as es}from"./assets/dir-sha-F8IESwzd.js";import{n as ts}from"./assets/managed-paths-DHIVkzHQ.js";var A=`gitlab`,ns=`GitLab`,rs=`https://gitlab.com/api/v4`,is=`https://api.netlify.com`,as=`auth`,os=`https://gitlab.com`,ss=`oauth/authorize`,cs=e=>di(e,A,{name:`name`,login:`username`,profileURL:`web_url`}),ls=e=>`${e}/-/user_settings/personal_access_tokens?${new URLSearchParams({name:`Sveltia CMS`,scopes:`api,read_user`})}`,{signIn:us,signOut:ds}=r(cs),ec=/(?<owner>.+)\/(?<repo>[^/]+)$/,j={...n},M=e=>e.match(ec)?.groups??{},N=e=>{let{owner:t,repo:n}=e??j;return encodeURIComponent(`${t}/${n}`)},P=(e,t)=>`/projects/${N(t)}/repository/branches/${encodeURIComponent(e)}`,tc=async(e,t)=>(await E(P(e,t)))?.commit,nc=async(e,t)=>(await tc(e,t))?.id,F=t({tree:`/-/tree`,blob:`/-/blob`,commit:`/-/commit`}),rc=`
  query($fullPath: ID!) {
    project(fullPath: $fullPath) {
      userPermissions {
        pushCode
      }
    }
  }
`,ic=async()=>{let e;try{e=await b(rc)}catch(e){if(it(e))throw e;let t=e?.cause?.status;throw ae(j,t===404?void 0:t)}return{found:!!e.project,canPush:!!e.project?.userPermissions.pushCode}},ac=async()=>{let{found:e,canPush:t}=await ic();if(!t)throw v(j.repo,e)},oc=async()=>{await p(x(j),async e=>({canPush:(await C(P(e))).can_push}))},sc=`
  query($fullPath: ID!) {
    project(fullPath: $fullPath) {
      repository {
        rootRef
      }
    }
  }
`,cc=async()=>{let e=await b(sc);return ln(j,{found:!!e.project,branch:e.project?.repository?.rootRef,getBaseURLs:F})},lc=`
  query($fullPath: ID!, $branch: String!) {
    project(fullPath: $fullPath) {
      repository {
        tree(ref: $branch) {
          lastCommit {
            sha
            message
          }
        }
      }
    }
  }
`,uc=e=>{ut.current=e,tn(j,{branch:e?x(j):j.branch,repoURL:e?void 0:dn(j,rr.current),getBaseURLs:F})},dc=async()=>{let{repo:e,branch:t}=j,n=on(),r;if(n){let e=await b(lc,{fullPath:i(n)});uc(!!e.project&&!e.project.repository.tree?.lastCommit),r=ut.current?void 0:e}if(!(r??=await(n?b(lc,{branch:x(j)}):b(lc))).project)throw o(`repository_not_found`,{repo:e});let{lastCommit:a}=r.project.repository.tree??{};if(!a)throw o(`branch_not_found`,{repo:e,branch:t});let{sha:s,message:c}=a;return{hash:s,message:c}},el=async()=>er(async e=>(await C(`/projects/${N()}/repository/branches?per_page=${st}&page=${e}`)).map(({name:e})=>e)),tl=async(e,t,n={})=>{let r;try{r=await b(t,{...n,paths:e})}catch(r){if(e.length===1)throw r;let i=Math.ceil(e.length/2),a=await tl(e.slice(0,i),t,n),o=await tl(e.slice(i),t,n);return[...a,...o]}return r.project.repository.blobs.nodes},I=async(e,t,n={})=>{if(!e.length)return[];let{isSelfHosted:r=!1}=j,i=r?20:100,a=r?2:4;return(await T(w(e,i),e=>tl(e,t,n),{concurrency:a})).flat()},nl=`
  query($fullPath: ID!, $branch: String!, $paths: [String!]!) {
    project(fullPath: $fullPath) {
      repository {
        blobs(ref: $branch, paths: $paths) {
          nodes {
            path
            oid
          }
        }
      }
    }
  }
`,rl=async(e,t,n={})=>{let r=await I(e,t,n);return Object.fromEntries(r.map(e=>[e.path,e]))},il=({projectId:e,path:t,ref:n,lfs:r=!1})=>`/projects/${e}/repository/files/${encodeURIComponent(t)}/raw?${r?`lfs=true&`:``}ref=${encodeURIComponent(n)}`,al=async(e,{ref:t,projectId:n=N()})=>{let r=Object.entries(e).filter(([,{size:e,rawTextBlob:t}])=>typeof t==`string`&&t.length<Number(e??0)&&ee(t)<Number(e));await T(r,async([e,r])=>{r.rawTextBlob=await C(il({projectId:n,path:e,ref:t}),{responseType:`text`})})},ol=100,L={base:void 0,fork:void 0},sl=()=>te(`gitlab`),R=()=>se(j),z=e=>at(j,e),cl=async()=>{let{owner:e,repo:t}=j,{found:n,canPush:r}=await ic();if(!n)throw g(`${e}/${t}`);return{canWrite:r}},ll=async()=>{let{owner:e,repo:t}=j,n;try{n=await C(`/projects/${N()}`)}catch(n){throw it(n)?n:tr(`Failed to read the repository.`,`open_authoring.permission_check_failed`,{repo:`${e}/${t}`})}let{id:r,forking_access_level:i}=n;return L.base=r,{allowForking:i!==`disabled`}},ul=async()=>{let{repo:e}=j,t=y.account?.login,n=await E(`/projects/${N({owner:t,repo:e})}`);if(n&&le(n.forked_from_project?.path_with_namespace,j)&&n.namespace?.kind===`user`&&n.namespace?.full_path===t)return L.fork=n.id,M(n.path_with_namespace)},dl=async()=>{let e=y.account?.login,t=(await C(`/projects/${N()}/forks?owned=true&per_page=${ol}`)).find(({namespace:t})=>t?.kind===`user`&&t?.full_path===e);if(t)return L.fork=t.id,M(t.path_with_namespace)},eu=async()=>await ul()??dl(),tu=[`none`,`finished`],nu=async(e,t)=>{await ot({repoPath:`${e.owner}/${e.repo}`,attemptsLeft:t,checkFork:async()=>{let t;try{({import_status:t}=await C(`/projects/${N(e)}`))}catch{return`pending`}return t===void 0||tu.includes(t)?`ready`:t===`failed`?`failed`:`pending`}})},ru=async()=>{let e=y.account?.login;try{return await C(`/projects/${N({owner:e,repo:j.repo})}`),!0}catch{return!1}},iu=async()=>{let{owner:e,repo:t}=j,n=`/projects/${N()}/fork`,r=`${e.replaceAll(`/`,`-`)}-${t}`,i=await ea({repoPath:`${e}/${t}`,requestFork:()=>C(n,{method:`POST`}),requestRenamedFork:()=>C(n,{method:`POST`,body:{name:r,path:r}}),conflictStatuses:[400,409],isNameTaken:ru}),a=M(i.path_with_namespace);return L.fork=i.id,await nu(a),a},au=async()=>{let e=!1;await ei({repository:j,fetchAccess:cl,fetchFork:async()=>{let[t,n]=await Promise.all([ll(),eu()]);return{allowForking:e}=t,n},fetchForkingAllowed:()=>e,createFork:iu})},ou=async()=>{L.base=void 0,L.fork=void 0,await ct(au)},su=67108864,cu=new Set,lu=2e3,uu=`
  query($fullPath: ID!, $branch: String!, $paths: [String!]!) {
    project(fullPath: $fullPath) {
      repository {
        blobs(ref: $branch, paths: $paths) {
          nodes {
            path
            oid
            lfsOid
          }
        }
      }
    }
  }
`,B=e=>e!==void 0&&typeof e!=`string`,du=async(e,{ref:t,repoPath:n})=>{let{owner:r,repo:i}=n??j,o=await I([...new Set(e.map(({path:e})=>e))],uu,{fullPath:`${r}/${i}`,branch:t}),s=new Map(o.map(e=>[e.path,e])),c=await T(e,async({path:e,data:t})=>{let n=s.get(e);return!n||t===void 0?!1:n.oid===await si(t)||B(t)&&!!n.lfsOid&&n.lfsOid===await a(t,{algorithm:`SHA-256`})},{concurrency:de});return{matched:new Set(e.filter((e,t)=>c[t]).map(({path:e})=>e)),existing:new Set(s.keys())}},ed=async({ex:e,branch:t,repoPath:n,previousHead:r,actions:i,additions:a,recheck:o=!0})=>{let s=k(e)&&o;if(!r||ci(e,[422]))return{};let c=new Map(a.map(({path:e,data:t})=>[e,t])),l=new Map;if(i.forEach(({action:e,file_path:t,previous_path:n,content:r})=>{e===`delete`?l.set(t,{state:`removed`}):e===`move`?(l.set(n,{state:`removed`}),l.set(t,r===void 0?{state:`present`}:{state:`written`,data:r})):l.set(t,{state:`written`,data:c.get(t)})}),!l.size)return{};let{commit:u,error:d}=await dr(async()=>{try{return{commit:await tc(t,n)}}catch(e){return{error:e}}},e=>!e.error&&e.commit?.id!==r,{attempts:s?4:1,interval:lu});if(d)return{};let f=u?.id??null;if(!f||f===r)return{head:f};try{let{matched:e,existing:t}=await du([...l].map(([e,{state:t,data:n}])=>({path:e,data:t===`written`?n:void 0})),{ref:f,repoPath:n});return[...l].every(([n,{state:r}])=>r===`written`?e.has(n):t.has(n)===(r===`present`))?{head:f,commit:{id:f,committed_date:u?.committed_date,parent_ids:u?.parent_ids}}:{head:f}}catch{return{head:f}}},td=async({changes:e,landed:t,lastCommit:n})=>{let r=[],i=[],a=[];e.forEach(e=>{e.action===`delete`?i.push(e.path):e.action===`move`?a.push(e):r.push(e)});let o=r.map(({path:e,data:t=``},n)=>ti({index:n,path:e,data:t},{encodeText:!1})),{queue:s,addedAgain:c}=oi(o,new Set([...i,...a.map(({previousPath:e})=>e)]));return{queue:s,addedAgain:c,getWriteActions:({index:e,contents:i})=>{let{action:a,path:o,data:s}=r[e],c=B(s)?`base64`:`text`,l={action:`create`,content:i,encoding:c,file_path:o};return t.has(o)?[{action:`delete`,file_path:o},l]:a===`update`?B(s)?[{action:`delete`,file_path:o,...n},l]:[{action:a,content:i,encoding:c,file_path:o,...n}]:[l]},lastActions:[...i.map(e=>({action:`delete`,file_path:e,...n})),...a.map(({path:e,previousPath:t,data:r})=>({action:`move`,...typeof r==`string`?{content:r,encoding:`text`}:{},file_path:e,previous_path:t,...n}))]}},nd=async({changes:e,landed:t,head:n,repoPath:r})=>{let i=e.filter(({action:e,path:n})=>(e===`create`||e===`update`)&&t.has(n));if(!i.length||!n)return new Set;try{return(await du(i,{ref:n,repoPath:r})).matched}catch{return new Set}},rd=async(e,t)=>{let{id:n,committed_date:r}=await C(`/projects/${N(t)}/repository/commits/${e}`);return{id:n,committed_date:r}},V=async(e,t)=>{nt(t,j);let n=t.branch?void 0:on(),r=t.branch?rr.current:n,i=t.branch?z(t.branch):n,a=i?.branch??j.branch,{commitAuthor:o}=y.account??{},s=(t.branch?t.headOid:m.current)||void 0,c=s?{last_commit_id:s}:{},l=t.branch?new Set:cu,u=await nd({changes:e,landed:l,head:s,repoPath:i}),{queue:d,addedAgain:f,getWriteActions:p,lastActions:ee}=await td({changes:e.filter(({path:e})=>!u.has(e)),landed:l,lastCommit:c}),te=`/projects/${N(i)}/repository/commits`,h=ne(nr(e,t)),g=t.startBranch??(n&&!await nc(a,n)?x(j):void 0),re=r?{start_project:L.base}:{},_=ni({expectedHead:t.branch?void 0:s,startHead:n&&g?void 0:s,fetchBranchHead:()=>nc(a,i),fetchLastCommit:dc,isRefusal:e=>e?.cause?.status===400&&!k(e)}),v,ie=await ai({queue:d,payloadSize:su,commitGroup:async({group:e,isLast:t,commitCount:n})=>{let{previousHead:r}=_;_.startCommit();let s=[...e,...t?f:[]],c=await ri(s,{encodeText:!1}),u=[...c.slice(0,e.length).flatMap(p),...t?[...ee,...c.slice(e.length).flatMap(p)]:[]];if(!u.length&&r)return rd(r,i);let d={branch:a,commit_message:h,actions:u,...o?{author_name:o.name,author_email:o.email}:{}},m;v&&({commit:m}=await ed({ex:v,branch:a,repoPath:i,previousHead:r,actions:u,additions:s,recheck:!1}));try{m??=await _.sendCommit(async()=>await C(te,{method:`POST`,body:g&&!n?{...d,start_branch:g,...re}:d,retryable:!0}),e=>ed({ex:e,branch:a,repoPath:i,previousHead:r,actions:u,additions:s}))}catch(e){throw k(e)&&(v=e),e}return v=void 0,_.recordCommit({sha:m.id,parentSha:m.parent_ids?.[0],commitCount:n}),t||e.forEach(({path:e})=>l.add(e)),m},isBranchUnmoved:_.isBranchUnmoved,onFailure:_.onFailure,isTemporaryFailure:e=>li(e)||k(e)&&!!_.previousHead,serviceLabel:j.label});l.clear(),n&&uc(!1);let{id:ae,committed_date:oe}=ie,se=await T(e,async({action:e,path:t,previousSha:n,data:r})=>r===void 0?e===`move`&&n?[t,{sha:n}]:null:[t,{sha:await si(r)}]);return{sha:ae,date:new Date(oe),parentSha:_.parentSha,files:Object.fromEntries(se.filter(e=>!!e))}},id=new Map,ad=async e=>{try{return await cn(id,e,async()=>{let{avatar_url:t}=await C(`/avatar?email=${encodeURIComponent(e)}&size=48`);return t||void 0})}catch{}},od=async(e,t)=>{let n=S(j,t?.branch),r=t?.sha??n.branch,i=N(n),a=await rn(e,e=>C(`/projects/${i}/repository/commits?ref_name=${encodeURIComponent(r??``)}&path=${encodeURIComponent(e)}&per_page=${l}`),e=>({sha:e.id,message:e.title??``,body:un(e.message),authorName:e.author_name,authorEmail:e.author_email,authorAvatarURL:void 0,date:new Date(e.committed_date)})),o=[...new Set(a.map(e=>e.authorEmail))].filter(e=>!!e),s=new Map;return await D(o,async e=>{s.set(e,await ad(e))}),a.forEach(e=>{e.authorAvatarURL=s.get(e.authorEmail)}),a},sd=100,cd=6048e5,ld={success:`ready`,pending:`pending`,running:`pending`,created:`pending`,preparing:`pending`,manual:`pending`,scheduled:`pending`,waiting_for_resource:`pending`,failed:`error`,canceled:`error`},ud={success:`ready`,created:`pending`,running:`pending`,blocked:`pending`,failed:`error`,canceled:`error`},dd=async()=>C(`/projects/${N()}/pipeline`,{method:`POST`,body:{ref:j.branch},responseType:`raw`}),ef=()=>d(j.branch,e=>P(e)),tf=async e=>{let t=new Date(Date.now()-cd).toISOString(),n=[...await C(`/projects/${N()}/deployments?order_by=updated_at&sort=desc&per_page=${sd}&updated_after=${encodeURIComponent(t)}`)??[]].reverse();Object.entries(e).forEach(([e,t])=>{ii(t,n.filter(t=>t.sha===e),({status:e})=>ud[e],({environment:e,status:t,deployable:n})=>({name:e?.name??``,url:e?.external_url,source:`deployment`,waiting:t===`blocked`||n?.status===`manual`}))})},nf=async(e,t)=>{let n=await C(`/projects/${N()}/repository/commits/${encodeURIComponent(e)}/statuses?per_page=${sd}`);ii(t[e],n,({status:e})=>ld[e],({name:e,status:t,target_url:n,description:r})=>({name:e??``,url:n,description:r,source:`status`,waiting:t===`manual`}))},rf=async(e,t)=>{await Promise.all([et(()=>tf(t)),D(e,e=>et(()=>nf(e,t)))])},af=async e=>u(e,{collect:rf,selfURL:j.repoURL}),of=`tree-cache`,sf=async({repository:e,roots:t,fetchTreeListing:n,cacheable:r,concurrency:i})=>{let a=lt(e,of),o=await ue(a),s=new Map,l=new Map,u=new Set,d=[],f=!1,p=async({path:e,sha:t})=>t?(u.add(t),o.get(t)||(l.has(t)||l.set(t,n(e).then(e=>(r&&(e.trees.length||e.blobs.length)&&s.set(t,e),e))),l.get(t))):n(e);try{let e=t;for(;e.length;){let t=await T(e,p,{concurrency:i}),n=e;e=t.flatMap(({trees:e,blobs:t},r)=>{let{path:i}=n[r],a=ce(i);return t.forEach(([e,t])=>{d.push({type:`blob`,path:`${a}${e}`,sha:t})}),e.map(([e,t])=>({path:`${a}${e}`,sha:t}))})}f=!0}finally{await c(a,s,f?[...o.keys()].filter(e=>!u.has(e)):[])}return d},cf=`
  query($fullPath: ID!, $ref: String!, $path: String!, $cursor: String!) {
    project(fullPath: $fullPath) {
      repository {
        tree(ref: $ref, path: $path) {
          trees(after: $cursor) {
            nodes {
              name
              sha
            }
            pageInfo {
              endCursor
              hasNextPage
            }
          }
        }
      }
    }
  }
`,lf=`
  query($fullPath: ID!, $branch: String!, $paths: [String!]!) {
    project(fullPath: $fullPath) {
      repository {
        blobs(ref: $branch, paths: $paths) {
          nodes {
            path
            size
            rawTextBlob
          }
        }
      }
    }
  }
`,uf=()=>N(O(j)),H=()=>{let e=O(j);return e===j?{}:{fullPath:`${e.owner}/${e.repo}`,branch:e.branch}},df=e=>{let t=e?.split(`,`).find(e=>/;\s*rel="next"/.test(e))?.match(/<([^>]+)>/)?.[1],n=t?URL.parse(t)?.searchParams:void 0,r=n?.get(`page_token`),i=n?.get(`page`);return r?{page_token:r}:i?{page:i}:void 0},ep=async(e,t)=>{let n={trees:[],blobs:[]},r;for(;;){let i=new URLSearchParams({...e&&{path:e},ref:t,per_page:`100`,pagination:`keyset`,...r}),a=await C(`/projects/${uf()}/repository/tree?${i}`,{responseType:`raw`});if(a.status===404&&!r||(await rt(a,`Failed to list the files`),(await a.json()).forEach(({type:e,name:t,id:r})=>{e===`tree`?n.trees.push([t,r]):e===`blob`&&n.blobs.push([t,r])}),!(r=df(a.headers.get(`Link`)))))return n}},{fetchDirSHA:tp,resetDirLookups:np}=es(j,async(e,t)=>{let{dirname:n=``,basename:r}=sr(t),i=``;for(;;){let{nodes:t=[],pageInfo:a}=(await b(cf,{ref:e,path:n,cursor:i,...H()})).project?.repository?.tree?.trees??{},o=t.find(({name:e})=>e===r)?.sha;if(o||!a?.hasNextPage)return o;i=a.endCursor}}),U=async(e,t)=>{let n=t??O(j).branch;return sf({repository:j,roots:(await T(e,async e=>e?{path:e,sha:await tp(n,e)}:{path:e})).filter(({path:e,sha:t})=>!e||t),fetchTreeListing:e=>ep(e,n),cacheable:!!t,concurrency:j.isSelfHosted?4:8})},rp=async e=>{let t=s(),n=ts();if(n){let{dirs:t,files:r}=n,[i,a]=await Promise.all([U(t.map(e=>tt(e)),e),I(r.map(e=>tt(e)),nl,{...H(),...e?{branch:e}:{}})]),o=[...i,...a.map(({path:e,oid:t})=>({type:`blob`,path:e,sha:t}))];if(o.length)return f(o)}return f(await U([t],e))},ip=({fetchingFiles:e,blobs:t})=>Object.fromEntries(e.map(({path:e,sha:n,type:r})=>{let i=t[e]?.rawTextBlob??void 0;return[e,{sha:n,size:0,text:i,meta:i===void 0&&r!==`asset`?void 0:{}}]})),ap=async(e,t)=>{let n=oe(e.length),r=e.filter(({type:e})=>e!==`asset`).map(({path:e})=>e),i;try{i=await rl(r,lf,{...H(),...t?{branch:t}:{}}),await al(i,{ref:t??O(j).branch,projectId:uf()})}finally{n()}return ip({fetchingFiles:e,blobs:i})},op=()=>({repository:j,fetchDefaultBranchName:cc,fetchLastCommit:dc,checkAccess:nn()?void 0:ac,isOpenAuthoringConfigured:sl}),sp=async({lastCommit:e}={})=>{await lr({...op(),initOpenAuthoring:ou,getBaseURLs:F,checkBranchAccess:oc,lastCommit:e,fetchFileList:rp,fetchFileContents:ap})},cp=async e=>{let{path:t,workflow:n}=e,r=S(j,n?.branch),{branch:i=``}=r,a=N(r);return C(il({projectId:a,path:t,ref:i,lfs:!0}),{responseType:`blob`})},lp=(e,t,n=N())=>E(il({projectId:n,path:e,ref:t}),{responseType:`text`}),up=async(e,{working:t=!1}={})=>sn({...op(),working:t,fetchText:t=>lp(e,t)}),dp=async(e,t,n)=>{let r=N(S(j,n?.branch));return T(t,t=>lp(t,e,r))},em=async e=>(await U([s()],e)).map(({path:e})=>e),tm=e(`https://status-api.hostedstatus.com/1.0/status/5b36dc6502d06804c08349f7`,({result:{status_overall:{status_code:e}}})=>e===100?`none`:[200,300,400].includes(e)?`minor`:[500,600].includes(e)?`major`:void 0),W=e=>`/projects/${N()}/merge_requests/${e}`,G={mergeRequests:100,files:100,branches:100,authoredMergeRequests:100},K=oa({regex:/^\s*(?:\[draft\]|\(draft\)|draft:)\s*/i,prefix:`Draft: `}),nm=e=>sa({login:e?.username,name:e?.name,id:e?.id}),q=(e,t)=>({number:e.iid,nodeId:String(e.id),title:K.strip(e.title),url:e.web_url,branch:e.source_branch,headSHA:e.sha,status:t,createdDate:new Date(e.created_at),updatedDate:new Date(e.updated_at),author:nm(e.author),files:[],canMerge:typeof e.user?.can_merge==`boolean`?e.user.can_merge:void 0,description:e.description??``}),rm=e=>{if(e.source_project_id!==e.target_project_id||e.target_branch!==x(j))return;let t=ia(e.labels??[]);if(t)return q(e,t)},im=e=>({path:e.deleted_file?e.old_path:e.new_path,sha:``,size:0,deleted:!!e.deleted_file,previousPath:e.renamed_file?e.old_path:void 0}),J=e=>{let{branch:t,...n}=z(e);return nc(t,n)},am=async e=>{let{number:t,branch:n,headSHA:r}=e,i=`/projects/${N()}`,[a,o]=await Promise.all([J(n),no(`${W(t)}/diffs?per_page=${G.files}`,G.files)]);if(!a||a===r||e.fork){e.files=o.map(im);return}let{diffs:s=[]}=await C(`${i}/repository/compare?from=${encodeURIComponent(x(j))}&to=${encodeURIComponent(a)}&straight=false`);Object.assign(e,{headSHA:a,files:s.map(im)})},om=`
  query($fullPath: ID!, $branch: String!, $paths: [String!]!) {
    project(fullPath: $fullPath) {
      repository {
        blobs(ref: $branch, paths: $paths) {
          nodes {
            path
            oid
            size
            rawTextBlob
          }
        }
      }
    }
  }
`,sm=`
  query($fullPath: ID!, $iids: [String!]) {
    project(fullPath: $fullPath) {
      mergeRequests(iids: $iids, first: 100) {
        nodes {
          iid
          userPermissions {
            canMerge
          }
        }
      }
    }
  }
`,cm=async e=>{let t=new Map(e.map(e=>[String(e.number),e])),n=w([...t.keys()],G.mergeRequests);await D(n,async e=>{try{(await b(sm,{iids:e})).project?.mergeRequests?.nodes.forEach(({iid:e,userPermissions:n})=>{let r=t.get(String(e));r&&typeof n?.canMerge==`boolean`&&(r.canMerge=n.canMerge)})}catch{}})},lm=async e=>{let t=ro(),n=e.files.filter(n=>!n.deleted&&!t.restoreFile(e,n));if(!n.length)return;let r=R(),{owner:i,repo:a}=r,o=e.headSHA??e.branch,s=await rl(n.map(({path:e})=>e),om,{fullPath:`${i}/${a}`,branch:o});await al(s,{ref:o,projectId:N(r)}),n.forEach(n=>{let r=Object.hasOwn(s,n.path)?s[n.path]:void 0;r?Object.assign(n,{sha:r.oid,size:Number(r.size)||0,text:r.rawTextBlob??void 0}):n.deleted=!0,t.rememberFile(e,n)})},um=(e,t)=>{let n=t?.fullPath??``,r=n.lastIndexOf(`/`);if(!(e.source_project_id===e.target_project_id||e.target_branch!==x(j)||r<1))return ra({owner:n.slice(0,r),repo:n.slice(r+1),headBranch:e.source_branch,editable:!!t?.allowCollaboration,draft:!!e.draft,labels:e.labels??[]},({status:t})=>q(e,t))},dm=`
  query($fullPath: ID!, $iids: [String!]) {
    project(fullPath: $fullPath) {
      mergeRequests(iids: $iids, first: 100) {
        nodes {
          iid
          allowCollaboration
          sourceProject {
            fullPath
          }
        }
      }
    }
  }
`,eh=async()=>{let e=(await C(`/projects/${N()}/merge_requests?state=opened&order_by=updated_at&per_page=${G.mergeRequests}&target_branch=${encodeURIComponent(x(j))}`)).filter(e=>e.source_project_id!==e.target_project_id);if(!e.length)return[];let t=await b(dm,{iids:e.map(({iid:e})=>String(e))}),n=new Map((t.project?.mergeRequests?.nodes??[]).map(({iid:e,allowCollaboration:t,sourceProject:n})=>[String(e),{fullPath:n?.fullPath,allowCollaboration:t}]));return e.map(e=>um(e,n.get(String(e.iid)))).filter(Boolean)},th=async()=>{let e=new Map,[t]=await Promise.all([sl()?eh():[],D(en(),async t=>{(await C(`/projects/${N()}/merge_requests?state=opened&order_by=updated_at&per_page=${G.mergeRequests}&labels=${encodeURIComponent(t)}`)).forEach(t=>{let n=rm(t);n&&e.set(t.iid,n)})})]);t.forEach(t=>{e.set(t.number,t)});let n=[...e.values()].sort((e,t)=>t.updatedDate.getTime()-e.updatedDate.getTime());return await Promise.all([cm(n.filter(({fork:e})=>!e)),D(n.filter(e=>!da(e)),async e=>{await am(e),ao()||await lm(e)})]),n},Y=async e=>{await la({branch:e,path:P(e,R()),goneStatuses:[404]})},nh=async({branch:e,title:t,status:n,description:r})=>{let i=n===`draft`,a=rr.current;return{...q(await C(`/projects/${N(a)}/merge_requests`,{method:`POST`,body:{title:K.format(t,i),source_branch:e,target_branch:x(j),description:r,remove_source_branch:!0,...a?{target_project_id:L.base,allow_collaboration:!0}:{labels:uo(n)}}}),n),title:t,branch:e,description:r}},rh=async(e,t=e=>e.source_project_id===e.target_project_id)=>(await C(`/projects/${N()}/merge_requests?state=opened&source_branch=${encodeURIComponent(e)}&per_page=${G.mergeRequests}`)).filter(t),X=async e=>await C(W(e.number)),ih=async(e,t)=>{let n=t((await X(e)).description??``);return await C(W(e.number),{method:`PUT`,body:{description:n}}),n},ah=`<!-- sveltia-cms:review `,oh=[`Developer`,`Maintainer`,`Owner`],sh=30,ch=[`UNREVIEWED`,`REVIEW_STARTED`,`UNAPPROVED`,`REVIEW_FAILED`],lh=20,uh=20,dh=100,eg=`id username name avatarUrl`,tg=`
  id
  body
  url
  createdAt
  system
  internal
  maxAccessLevelOfAuthor
  author {
    ${eg}
    bot
  }
  lastEditedBy {
    username
  }
`,ng=`
  iid
  author {
    username
  }
  approvedBy {
    nodes {
      ${eg}
      bot
    }
  }
  reviewers {
    nodes {
      ${eg}
      mergeRequestInteraction {
        reviewState
      }
    }
  }
`,rg=`
  query($fullPath: ID!, $iids: [String!]) {
    project(fullPath: $fullPath) {
      visibility
      mergeRequests(iids: $iids, first: ${lh}) {
        nodes {
          ${ng}
          notes(filter: ONLY_COMMENTS, last: 30) {
            pageInfo {
              hasPreviousPage
              startCursor
            }
            nodes {
              ${tg}
            }
          }
        }
      }
    }
  }
`,ig=`
  query($fullPath: ID!, $iid: String!, $cursor: String) {
    project(fullPath: $fullPath) {
      mergeRequest(iid: $iid) {
        notes(filter: ONLY_COMMENTS, last: 100, before: $cursor) {
          pageInfo {
            hasPreviousPage
            startCursor
          }
          nodes {
            ${tg}
          }
        }
      }
    }
  }
`,ag=`
  query($fullPath: ID!, $iid: String!, $cursor: String) {
    project(fullPath: $fullPath) {
      visibility
      mergeRequest(iid: $iid) {
        ${ng}
        discussions(last: 50, before: $cursor) {
          pageInfo {
            hasPreviousPage
            startCursor
          }
          nodes {
            id
            resolvable
            resolved
            userPermissions {
              resolveNote
            }
            notes {
              nodes {
                ${tg}
                position {
                  filePath
                  newPath
                  newLine
                }
              }
            }
          }
        }
      }
    }
  }
`,og=`
  query($fullPath: ID!, $iid: String!) {
    project(fullPath: $fullPath) {
      mergeRequest(iid: $iid) {
        allowsMultipleReviewers
        reviewers {
          nodes {
            id
          }
        }
      }
    }
  }
`,sg=`
  mutation($fullPath: ID!, $iid: String!) {
    mergeRequestRequestChanges(input: { projectPath: $fullPath, iid: $iid }) {
      errors
    }
  }
`,Z=e=>e.slice(e.lastIndexOf(`/`)+1),Q=e=>{if(!e)return;let{id:t,username:n,name:r,avatarUrl:i}=e;return{login:n,name:r||n,avatarURL:i?new URL(i,j.repoURL).href:void 0,id:Number(Z(t))}},$=(e,t)=>{let{id:n,body:r,url:i,createdAt:a,maxAccessLevelOfAuthor:o,lastEditedBy:s}=e,c=Q(e.author);return{id:Z(n),author:c,trusted:!!c&&c.login===t||oh.includes(o),isBot:!!e.author?.bot,edited:!!s&&(!!e.author?.bot||s.username!==c?.login),body:r,date:new Date(a),url:i}},cg=e=>!e.system&&!e.internal,lg=e=>e.body.startsWith(ah),ug=(e,t)=>{let n=e.reviewers?.nodes??[],r=(e.approvedBy?.nodes??[]).filter(({username:t,bot:n})=>t!==e.author?.username&&!(n&&nn())),i=(e,t,n)=>({id:`${e}-${t.username}`,author:Q(t),verdict:n,trusted:!0,body:``});return{reviews:[...r.map(e=>i(`approval`,e,`approved`)),...n.filter(e=>e.mergeRequestInteraction?.reviewState===`REQUESTED_CHANGES`).map(e=>i(`changes`,e,`changes_requested`)),...t],requestedReviewers:n.filter(e=>ch.includes(e.mergeRequestInteraction?.reviewState)).map(e=>Q(e))}},dg=e=>e?.visibility?e.visibility===`public`:void 0,e_=({iid:e,notes:t})=>an(t,async t=>{let{project:n}=await b(ig,{iid:e,cursor:t});return n.mergeRequest.notes}),t_=async e=>{let t=new Map,n=e.flatMap(({number:e})=>e?[String(e)]:[]),r=async(e,n)=>{try{let r=(await e_(e)).filter(e=>cg(e)&&lg(e)).map(t=>$(t,e.author?.username));t.set(Number(e.iid),{...ug(e,r),isPublic:n})}catch{}};return await D(w(n,lh),async e=>{try{let t=await b(rg,{iids:e}),n=t?.project?.mergeRequests?.nodes??[];await D(n,e=>r(e,dg(t.project)))}catch{}}),t},n_=async e=>{let t={},n=await _(async n=>{let r=await b(ag,{iid:e,cursor:n});if(!r?.project?.mergeRequest)throw Error(`The merge request reviews couldn’t be loaded.`);return t=r.project,t.mergeRequest.discussions},{maxPages:uh});return{mergeRequest:t.mergeRequest,discussions:n,isPublic:dg(t)}},r_=async e=>{let{mergeRequest:t,discussions:n,isPublic:r}=await n_(String(e.number)),i=t.author?.username,a=[],o=[],s=[];n.forEach(e=>{let t=e.notes.nodes.filter(cg);if(!t.length)return;let[n]=t,{position:r}=n;if(lg(n))a.push($(n,i)),t.shift();else if(!r&&!e.resolvable&&t.length===1){o.push($(n,i));return}t.length&&s.push({id:Z(e.id),path:r?.newPath??r?.filePath,line:r?.newLine??void 0,resolved:e.resolved,canReply:!0,canResolve:e.resolvable&&!!e.userPermissions?.resolveNote,comments:t.map(e=>$(e,i))})});let{reviews:c,requestedReviewers:l}=ug(t,a);return{reviews:c,comments:o,threads:s,requestedReviewers:l,isPublic:r}},i_=e=>e.replace(/^(\r*)\//gm,`$1​/`),a_=async(e,t)=>{await C(`${W(e.number)}/notes`,{method:`POST`,body:{body:i_(t)}})},o_=async e=>{let{user_has_approved:t,user_can_approve:n}=await C(`${e}/approvals`);return{hasApproved:t,canApprove:n}},s_=async e=>{let t=W(e.number);(await o_(t)).hasApproved&&await C(`${t}/unapprove`,{method:`POST`})},c_=async(e,{verdict:t,body:n})=>{let r=t===`changes_requested`;if(r&&await s_(e),await a_(e,n),r)try{await b(sg,{iid:String(e.number)})}catch{}},l_=async(e,t,n)=>{await C(`${W(e.number)}/discussions/${encodeURIComponent(t)}/notes`,{method:`POST`,body:{body:i_(n)}})},u_=async(e,t,n)=>{await C(`${W(e.number)}/discussions/${encodeURIComponent(t)}`,{method:`PUT`,body:{resolved:n}})},d_=async e=>{let t=await no(`/projects/${N()}/members/all?per_page=${dh}`,dh),n=new Map;return t.forEach(t=>{let{id:r,username:i,name:a,state:o,access_level:s,avatar_url:c}=t;o===`active`&&s>=sh&&i!==e.author?.login&&n.set(r,{login:i,name:a||i,avatarURL:c||void 0,id:r})}),[...n.values()]},e1=async(e,t,n)=>{let r=Number(t.id),i=(await b(og,{iid:String(e.number)}))?.project?.mergeRequest;if(!r||!i)throw Error(`The reviewers couldn’t be changed.`);let a=i.reviewers.nodes.map(({id:e})=>Number(Z(e)));if(a.includes(r)===n)return;if(n&&a.length&&!i.allowsMultipleReviewers)throw Error(`This merge request can only have one reviewer, and it already has one. Remove that reviewer first.`);let o=a.filter(e=>e!==r),s=n?[...o,r]:o,{reviewers:c=[]}=await C(W(e.number),{method:`PUT`,body:{reviewer_ids:s.length?s:[0]}}),l=new Set(c.map(({id:e})=>e));if(l.has(r)!==n||o.some(e=>!l.has(e)))throw Error(`GitLab didn’t change the reviewers as requested.`)},t1=async()=>{let e=or(),t=await C(`/projects/${N(R())}/repository/branches?search=${encodeURIComponent(`^${e}`)}&per_page=${G.branches}`);return ui(t.length,G.branches),t},n1=e=>e.source_project_id===L.fork&&e.target_branch===x(j),r1=e=>n1(e)&&y.account?.id!==void 0&&e.author?.id===y.account.id,i1=async e=>{let t=new Map;if(!e.length)return t;let n=new Set(e);return(await C(`/projects/${N()}/merge_requests?state=all&order_by=created_at&sort=desc&author_id=${y.account?.id}&per_page=${G.authoredMergeRequests}`)).forEach(e=>{r1(e)&&n.has(e.source_branch)&&!t.has(e.source_branch)&&t.set(e.source_branch,e)}),t},a1=(e,t)=>{let{name:n,commit:r}=e,{id:i,message:a,committed_date:o,author_name:s,author_email:c}=r??{};return ta({branch:n,headSHA:i,message:a,committedDate:o,author:s&&{name:s,email:c??``}||void 0,request:t&&{merged:t.state===`merged`,open:t.state===`opened`,draft:t.draft,number:t.iid,nodeId:String(t.id),title:t.title,url:t.web_url,createdAt:t.created_at,updatedAt:t.updated_at,author:nm(t.author)},getTitle:e=>K.strip(e?.title??a??``)})},o1=async e=>{let t=x(j),{diffs:n=[]}=await C(`/projects/${N(R())}/repository/compare?from=${encodeURIComponent(t)}&to=${encodeURIComponent(e.branch)}&from_project_id=${L.base}`);e.files=n.map(im)},s1=async()=>{let e=await t1(),t=await i1(e.map(({name:e})=>e)),n=await eo(e,e=>{let n=t.get(e.name);return{branch:e.name,headSHA:e.commit?.id,merged:n?.state===`merged`,mergedHeadSHA:n?.sha}},e=>a1(e,t.get(e.name)),Y);await D(n,o1);let r=n.filter(({files:e})=>e.length);return ao()||await D(r,lm),r},c1=({status:e,title:t,state:n,draft:r})=>e===`draft`?n===`opened`&&!r?{title:K.format(t,!0)}:{}:{...n===`closed`?{state_event:`reopen`}:{},...r?{title:t}:{}},l1=async(e,t)=>{Object.keys(t).length&&await C(W(e),{method:`PUT`,body:t})},u1=409,d1=async e=>dt(e,{createRequest:nh,existsStatus:u1,fetchOpenRequest:async e=>(await rh(e,n1))[0],isEntryRequest:r1,getReference:e=>`!${e.iid}`,inUseMessage:`The workflow branch is in use by another merge request.`,adoptRequest:async t=>{let{branch:n,title:r,status:i}=e;return await l1(t.iid,c1({status:i,title:r,state:t.state,draft:t.draft})),{...q(t,i),title:r,branch:n}}}),e0=async e=>{let t=await X(e);return{merged:t.state===`merged`,isEntryRequest:r1(t),getMergedSHA:async()=>t.sha,state:t.state,draft:t.draft}},t0=async({pullRequest:{number:e,title:t},status:n,state:r,draft:i})=>{await l1(e,c1({status:n,title:t,state:r,draft:i}))},n0=async(e,t)=>ir({pullRequest:e,status:t,requestKey:`number`,createRequest:d1,fetchRequest:e0,applyStatus:t0,fetchBranchHead:J,deleteBranch:Y}),r0=[`preparing`,`unchecked`,`checking`,`approvals_syncing`],i0=ur,a0=[...r0,`ci_still_running`,`mergeable`],o0=ur,s0=async()=>so({fetchLabelled:th,fetchFork:s1}),c0=async(e,t)=>{let{branch:n=``}=t,r=x(j);return to({branch:n,branchExistsStatus:400,commitFromStart:()=>V(e,{...t,startBranch:r}),commitOnBranch:()=>V(e,t),findOpenPullRequest:async()=>{let[e]=await rh(n);return e?`!${e.iid}`:void 0},inUseMessage:`The workflow branch is in use by another merge request.`,deleteBranch:Y})},l0=async(e,t,n)=>{let{branch:r=``}=t,i=await oo({branch:r,headSHA:n.headSHA,fetchBranchHead:J,getBranchRepository:z});try{return await V(e,{...t,headOid:i})}catch(e){if(e.cause?.status===400&&!k(e)){let e=await J(r).catch(()=>void 0);e&&await ie(i,async()=>({hash:e}))}throw e}},u0=async(e,t)=>{if(re.current)return n0(e,t);let n=uo(t),r=t===`draft`,i=K.format(e.title,r);return await C(W(e.number),{method:`PUT`,body:{title:i,add_labels:n,remove_labels:en().filter(e=>e!==n).join(`,`)}}),{...e,status:t,updatedDate:new Date}},d0=async(e,t)=>{let n=W(e.number),{hasApproved:r,canApprove:i}=await o_(n);!r&&i!==!1&&await C(`${n}/approve`,{method:`POST`,body:{sha:e.headSHA}}),t&&await a_(e,t)},ev=async e=>co(e,{commitToNewBranch:c0,commitToExistingBranch:l0,createPullRequest:nh,updateDescription:ih}),tv=1e3,nv=async e=>{let{item:t,branchHead:n}=await(e=>dr(async()=>{let t=await X(e),{sha:n,target_branch:r,source_project_id:i,target_project_id:a}=t;return!n||r!==x(j)||i!==a?{item:t,branchHead:void 0}:{item:t,branchHead:await J(e.branch)??n}},({item:t,branchHead:n})=>n===void 0||n===t.sha||n!==e.headSHA,o0))(e);if(!n)return{headSHA:t.sha,onConfiguredBranches:!1,files:[],complete:!1};let r=ua(e,n);if(r)return r;let{diffs:i=[]}=await C(`/projects/${N()}/repository/compare?from=${encodeURIComponent(x(j))}&to=${encodeURIComponent(n)}&straight=false`),a=t.sha===n?t.changes_count:void 0,o=a==null?void 0:`${a}`,s=o===void 0?i.length<tv:!o.endsWith(`+`)&&i.length>=Number(o);return{headSHA:n,onConfiguredBranches:!0,files:i.map(e=>({path:e.new_path,status:e.new_file?`added`:e.deleted_file?`removed`:e.renamed_file?`renamed`:`modified`,previousPath:e.renamed_file?e.old_path:void 0,mode:e.deleted_file?void 0:e.b_mode})),complete:s}},rv=async({headSHA:e,paths:t})=>{let[n,r]=await Promise.all([x(j),e].map(async e=>{let n=await I(t,nl,{branch:e});return new Map(n.map(({path:e,oid:t})=>[e,t]))}));return t.filter(e=>n.get(e)===r.get(e))},iv=async({pullRequest:e,path:t,body:n,refusal:r})=>{let{state:i,status:a}=await(e=>dr(async()=>{let{state:t,detailed_merge_status:n}=await X(e);return{state:t,status:n}},({status:e})=>!r0.includes(e),i0))(e);if(i===`merged`)return!0;if(a===`mergeable`)return await C(t,{method:`PUT`,body:n}),!0;if(a!==`ci_still_running`)throw r;return await C(t,{method:`PUT`,body:{...n,auto_merge:!0,merge_when_pipeline_succeeds:!0}}),await(e=>aa({read:()=>X(e),check:e=>{if(!e)return{};let{state:t,merge_when_pipeline_succeeds:n,detailed_merge_status:r}=e,i=t===`opened`&&!!n;return{merged:t===`merged`,failure:t===`locked`||i&&a0.includes(r)?void 0:`${t}, ${r}, auto-merge ${n?`on`:`off`}`,armed:i}},cancel:()=>C(`${W(e.number)}/cancel_merge_when_pipeline_succeeds`,{method:`POST`}),label:`merge request !${e.number}`}))(e),!1},av={fetchPullRequests:s0,savePullRequest:ev,updateStatus:u0,approve:d0,withdrawApproval:s_,fetchBranchHead:J,fetchMergeState:nv,fetchUnchangedPaths:rv,publish:async e=>{na();let t=lo(),n=`${W(e.number)}/merge`,r={squash:t,should_remove_source_branch:!0,...e.headSHA?{sha:e.headSHA}:{},...t?{squash_commit_message:e.title}:{merge_commit_message:e.title}},i=!0;try{await C(n,{method:`PUT`,body:r})}catch(t){if(t.cause?.status!==405)throw t;i=await iv({pullRequest:e,path:n,body:r,refusal:t})}i&&await Y(e.branch)},discard:e=>io(j,e,{deleteBranch:Y,closeRequest:e=>C(W(e),{method:`PUT`,body:{state_event:`close`}})}),createBranch:async e=>{re.current||await C(`/projects/${N()}/repository/branches`,{method:`POST`,body:{branch:e,ref:x(j)}})},openRequest:ca(nh),deleteBranch:Y,fetchReviewStates:t_,fetchReviewActivity:r_,submitReview:c_,addReviewComment:a_,replyToThread:l_,resolveThread:u_,fetchReviewerCandidates:d_,setReviewerRequest:e1},ov=`v1/auth/authorize`,sv={isGit:!0,name:A,label:ns,repository:j,statusDashboardURL:`https://status.gitlab.com/`,movesFilesWithoutData:!0,checkStatus:tm,init:()=>{let{backend:e}=cr.current??{};if(e?.name!==`gitlab`)return;let{repo:t,branch:n,auth_type:r=``,base_url:i=r===`pkce`?os:is,auth_endpoint:a=r===`pkce`?ss:as,app_id:o=``,api_root:s=rs,graphql_api_root:c=s.replace(/\/api\/.+$/,`/api/graphql`),include_credentials:l=!1}=e,{owner:u,repo:d}=M(t),f=`${u}/${d}`;return ar(j,{service:A,label:ns,owner:u,repo:d,branch:n,restApiRoot:s,defaultApiRoot:rs,getTokenPageURL:ls,getBaseURLs:F,authRoot:i,authPath:r===`additions`?ov:a,tokenPath:`/token`,api:{clientId:o,authScope:`api`,authScheme:`Bearer`,restBaseURL:h(s),graphqlBaseURL:h(c),includeCredentials:l},queryVars:{fullPath:f,branch:n}}),j},signIn:us,signOut:ds,fetchFiles:sp,fetchLastCommit:dc,fetchBlob:cp,fetchFilePaths:em,fetchFileText:up,fetchDirSHA:tp,commitChanges:V,fetchFileCommits:od,fetchFilesAtCommit:dp,triggerDeployment:dd,fetchBranchHeadSHA:ef,fetchBranches:el,fetchDefaultBranchName:cc,fetchDeployments:af,workflow:av};export{sv as gitlab};
//# sourceMappingURL=gitlab.js.map
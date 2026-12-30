// 将已构建的 dist 写入独立 Git 树，保留工作区、暂存区和 gh-pages 的既有历史。
import {execFileSync} from 'node:child_process'
import {mkdtempSync,readFileSync,rmSync,rmdirSync,existsSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join,resolve} from 'node:path'

const git=(args,options={})=>execFileSync('git',args,{encoding:'utf8',...options}).trim()
const root=git(['rev-parse','--show-toplevel'])
const source=git(['rev-parse','--short','HEAD'])
const out=resolve(root,'dist')
const html=readFileSync(join(out,'index.html'),'utf8')
if(!html.includes('超省学习通')||!html.includes('./courses/catalogue-')||!existsSync(join(out,'.nojekyll'))){
  throw Error('未找到完整的发布文件，请先运行 npm run build。')
}
const branch='refs/heads/gh-pages'
const prior=git(['ls-remote','--heads','origin',branch]).split(/\s/)[0]
if(prior)git(['fetch','--no-tags','origin',branch])
const scratch=mkdtempSync(join(tmpdir(),'learning-atlas-index-'))
try{
  const options={cwd:out,env:{
    ...process.env,GIT_DIR:git(['rev-parse','--absolute-git-dir']),
    GIT_WORK_TREE:out,GIT_INDEX_FILE:join(scratch,'index')
  }}
  git(['read-tree','--empty'],options)
  git(['add','-f','--all','--','.'],options)
  const tree=git(['write-tree'],options)
  if(prior&&git(['rev-parse',prior+'^{tree}'])===tree){
    console.log('线上分支的内容已是最新。')
  }else{
    const parent=prior?['-p',prior]:[]
    const commit=git(['commit-tree',tree,...parent,'-m','发布超省学习通 '+source])
    execFileSync('git',['push','origin',commit+':'+branch],{stdio:'inherit'})
    console.log('已更新 gh-pages '+commit)
  }
}finally{
  rmSync(join(scratch,'index'),{force:true})
  rmSync(join(scratch,'index.lock'),{force:true})
  rmdirSync(scratch)
}

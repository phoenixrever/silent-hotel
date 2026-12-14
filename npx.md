```shell
Set-ExecutionPolicy -Scope CurrentUser RemoteSigned

npx.cmd skills --help

npx skills add vercel-labs/agent-skills `
  --skill vercel-react-best-practices `
  --skill web-design-guidelines `
  -a github-copilot
  
```

# 搜索 Skill
npx skills find nextjs

# 查看仓库可用 Skill
npx skills add vercel-labs/agent-skills --list

# 查看已安装 Skill
npx skills list

# 检查更新
npx skills check

# 更新 Skill
npx skills update

# 创建 Skill 模板
npx skills init japanese-ryokan-design

# 恢复项目 Skills
npx skills install
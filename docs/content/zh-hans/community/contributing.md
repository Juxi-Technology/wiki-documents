---
title: 贡献指南
description: "为钜犀科技 Wiki 贡献内容的完整指南——从 Fork 仓库、提交 Pull Request 到新增教程的流程说明。"
---

# 贡献指南

感谢你考虑为钜犀科技 Wiki 做贡献！本文档将引导你完成贡献流程。

> **发现文档错误？** [提交 Doc Issue](https://github.com/Juxi-Technology/wiki-documents/issues/new?template=bug-report.md)。
> **使用上有疑问或想法？** 欢迎到 [GitHub Discussions](https://github.com/Juxi-Technology/wiki-documents/discussions) 交流。

## 准备工作

1. **Fork** [wiki-documents 仓库](https://github.com/Juxi-Technology/wiki-documents)
2. 克隆你的 Fork 到本地
3. 安装依赖：

```bash
cd wiki-documents
npm ci
```

4. 启动本地开发服务器预览：

```bash
npm run docs:dev
```

浏览器访问 `http://localhost:5173` 即可预览你的修改。

## 贡献方式

### 修正文档错误

发现错别字、错误链接、过时信息？直接提交 Pull Request 到 `main` 分支。

### 新增教程

如果你有使用钜犀科技产品的教程想要分享：

1. 先在 [GitHub Discussions](https://github.com/Juxi-Technology/wiki-documents/discussions) 中提一个 Proposal，说明教程主题和大致内容
2. 待维护者确认后，参照现有教程结构编写
3. 提交 PR

### 翻译贡献

项目支持 11 种语言：英文为 root 主目录（无前缀），其余语言位于子目录：`zh-hans/`、`zh-hant/`、`ja/`、`ko/`、`de/`、`fr/`、`es/`、`it/`、`pt-br/`、`pt-pt/`。翻译遵循以下规则：

- 每个 `.md` 文件在三语目录中应有对应文件
- 图片共用 `docs/public/images/` 下的资源
- 保持各语言版本的链接指向对应语言路径

## 内容规范

### 图片

- 存放路径：`docs/public/images/tutorials/{产品名}/{教程名}/`
- 命名规则：按序号或描述性命名（如 `1.png`，`wiring-diagram.png`）
- 在教程中使用相对路径引用：

```markdown
![描述](../../../public/images/tutorials/xxx/xxx.png)
```

### 文件命名

- 教程文件使用英文命名，kebab-case 风格
- 每个 `.md` 文件需要有 `title` 和 `description` frontmatter

### 代码块

- 必须标注语言类型
- 确保命令可正确运行

## PR 流程

1. 确保本地构建通过：`npm run docs:build`
2. 填写 Pull Request 模板中的所有内容
3. CI 构建通过后，至少 1 位维护者批准方可合并
4. CI 检查（`.github/workflows/ci.yml`）必须通过；合并不会自动部署，需由维护者手动运行 `npm run deploy`。

## 行为准则

- 尊重所有贡献者和用户
- 提供客观、准确的技术内容
- 不提交未经测试的代码或命令

感谢你的贡献！🎉

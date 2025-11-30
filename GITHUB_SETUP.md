# GitHub 推送指南

## 📋 步骤说明

### 1. 在 GitHub 上创建新仓库

1. 登录 GitHub
2. 点击右上角的 "+" 按钮，选择 "New repository"
3. 填写仓库信息：
   - **Repository name**: `furniture-erp` (或你喜欢的名称)
   - **Description**: `家具行业 ERP 系统（前端 + 后端）`
   - **Visibility**: 选择 Public 或 Private
   - **不要**勾选 "Initialize this repository with a README"（因为我们已经有了）
4. 点击 "Create repository"

### 2. 推送代码到 GitHub

在终端中执行以下命令（将 `YOUR_USERNAME` 替换为你的 GitHub 用户名，`REPO_NAME` 替换为你的仓库名）：

```bash
cd /Users/guoweisheng/家具

# 添加远程仓库
git remote add origin https://github.com/YOUR_USERNAME/REPO_NAME.git

# 或者使用 SSH（如果你配置了 SSH key）
# git remote add origin git@github.com:YOUR_USERNAME/REPO_NAME.git

# 推送代码
git branch -M main
git push -u origin main
```

### 3. 如果遇到认证问题

如果推送时要求输入用户名和密码，你需要：

**方式一：使用 Personal Access Token**
1. 在 GitHub 设置中生成 Personal Access Token
2. 使用 token 作为密码

**方式二：配置 SSH Key**
1. 生成 SSH key：`ssh-keygen -t ed25519 -C "your_email@example.com"`
2. 将公钥添加到 GitHub 账户设置中
3. 使用 SSH URL：`git@github.com:YOUR_USERNAME/REPO_NAME.git`

## 🔍 验证推送

推送成功后，在 GitHub 仓库页面应该能看到：
- `furniture-backend/` 目录（后端代码）
- `furniture/` 目录（前端代码）
- `README.md` 文件

## 📝 后续更新

以后更新代码时，使用以下命令：

```bash
cd /Users/guoweisheng/家具

# 添加更改
git add .

# 提交更改
git commit -m "描述你的更改"

# 推送到 GitHub
git push
```

## ⚠️ 注意事项

1. **不要提交敏感信息**：
   - `.env` 文件已添加到 `.gitignore`
   - 数据库密码等敏感信息不要提交

2. **node_modules 已排除**：
   - `node_modules/` 目录不会上传到 GitHub
   - 其他开发者需要运行 `npm install` 安装依赖

3. **数据库文件**：
   - 数据库初始化脚本 `sql/init.sql` 已包含在仓库中
   - 但实际数据库文件不会上传


# 推送到 GitHub 指南

## 🔐 认证方式

推送代码到 GitHub 需要认证。有以下几种方式：

### 方式一：使用 Personal Access Token（推荐）

1. **生成 Token**：
   - 访问：https://github.com/settings/tokens
   - 点击 "Generate new token" → "Generate new token (classic)"
   - 填写 Note（如：furniture-erp）
   - 选择过期时间
   - 勾选 `repo` 权限
   - 点击 "Generate token"
   - **复制 token**（只显示一次，请保存好）

2. **推送代码**：
   ```bash
   cd /Users/guoweisheng/家具
   git push -u origin main
   ```
   - Username: 输入你的 GitHub 用户名（gwsad）
   - Password: 输入刚才生成的 token（不是密码）

### 方式二：使用 SSH Key（推荐用于长期使用）

1. **检查是否已有 SSH key**：
   ```bash
   ls -al ~/.ssh
   ```

2. **生成新的 SSH key**（如果没有）：
   ```bash
   ssh-keygen -t ed25519 -C "your_email@example.com"
   # 按回车使用默认路径
   # 可以设置密码或直接回车
   ```

3. **添加 SSH key 到 GitHub**：
   ```bash
   # 复制公钥
   cat ~/.ssh/id_ed25519.pub
   ```
   - 访问：https://github.com/settings/keys
   - 点击 "New SSH key"
   - 粘贴公钥内容
   - 点击 "Add SSH key"

4. **修改远程地址为 SSH**：
   ```bash
   cd /Users/guoweisheng/家具
   git remote set-url origin git@github.com:gwsad/furniture.git
   ```

5. **推送代码**：
   ```bash
   git push -u origin main
   ```

### 方式三：使用 GitHub CLI

如果安装了 GitHub CLI：
```bash
gh auth login
git push -u origin main
```

## 📝 快速推送命令

选择一种认证方式后，执行：

```bash
cd /Users/guoweisheng/家具
git push -u origin main
```

## ✅ 验证推送成功

推送成功后，访问 https://github.com/gwsad/furniture 应该能看到：
- `furniture-backend/` 目录
- `furniture/` 目录
- `README.md` 文件
- 所有源代码文件

## 🔄 后续更新

以后更新代码时：
```bash
cd /Users/guoweisheng/家具
git add .
git commit -m "描述你的更改"
git push
```


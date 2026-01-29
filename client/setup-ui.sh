#!/bin/bash

# 重庆城市运营 - UI界面安装脚本
# ================================

# 1. 创建必要文件夹
mkdir -p src/styles src/components src/pages backup

# 2. 备份原文件
cp -r src/components backup/ 2>/dev/null
cp -r src/pages backup/ 2>/dev/null
cp src/App.jsx backup/ 2>/dev/null

# 3. 复制新文件
cp ~/Desktop/files/GlobalStyles.css src/styles/
cp ~/Desktop/files/AppLayout.jsx src/components/
cp ~/Desktop/files/Home.jsx src/pages/
cp ~/Desktop/files/Home.css src/pages/

# 4. 安装依赖
npm install framer-motion lucide-react

echo "✅ 文件已就位！现在请修改 src/main.jsx 和 src/App.jsx"

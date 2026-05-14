# 婚姻状况调查问卷系统 (Marriage Status Survey)

这是一个简单的全栈 Web 应用，用于收集和统计用户的婚姻状况调研数据。

## 项目特点

- **全栈实现**：包含 Vue 3 前端、Node.js (Express) 后端。
- **轻量级存储**：使用 SQLite 嵌入式数据库，无需安装额外的数据库服务，本地直接运行。
- **实时统计**：支持问卷提交及实时数据汇总展示。
- **前后端分离**：前端使用 Vite 构建，后端提供 RESTful API。

## 技术栈

- **前端**: Vue 3, Vite, Axios, Vanilla CSS
- **后端**: Node.js, Express, CORS
- **数据库**: SQLite (sqlite3)

## 目录结构

```text
D:\PROJECT\AI\GEMINI\REPORT
├── client/              # 前端项目 (Vue 3 + Vite)
│   ├── src/             # 源代码
│   ├── package.json     # 前端依赖配置
│   └── vite.config.js   # Vite 配置文件 (含 API 代理)
├── server/              # 后端项目 (Node.js + Express)
│   ├── server.js        # 后端入口及 API 实现
│   ├── database.js      # 数据库初始化逻辑
│   ├── package.json     # 后端依赖配置
│   └── survey.db        # SQLite 数据库文件 (运行时生成)
└── README.md            # 项目说明文档
```

## 快速开始

### 1. 克隆项目
```bash
git clone <repository-url>
cd ai-gemini-report
```

### 2. 运行后端服务
```bash
cd server
npm install
npm start
```
后端服务将运行在 `http://localhost:3000`。

### 3. 运行前端应用
```bash
cd ../client
npm install
npm run dev
```
前端应用通常运行在 `http://localhost:5173`。

## 功能说明

1. **问卷填写**：访问前端页面，选择性别、年龄段、婚姻状况及满意度，点击提交。
2. **提交校验**：后端会自动验证字段完整性，确保数据准确。
3. **数据统计**：点击“查看统计”按钮，系统将从后端获取最新数据并以百分比形式展示分布情况。

## 开发记录
详细的设计文档和执行计划可以参考：
- `docs/superpowers/specs/2026-05-14-marriage-survey-design.md`
- `docs/superpowers/plans/2026-05-14-marriage-survey-implementation.md`

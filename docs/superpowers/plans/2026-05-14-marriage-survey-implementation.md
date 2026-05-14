# 婚姻状况调查问卷系统实施计划

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** 构建一个包含 Vue 3 前端、Node.js 后端和 SQLite 数据库的完整婚姻状况调查系统。

**Architecture:** 采用前后端分离架构。后端使用 Express 提供 RESTful API，并利用 SQLite 存储数据；前端使用 Vue 3 (Vite) 构建交互界面，通过 Axios 与后端通信。

**Tech Stack:** Node.js, Express, SQLite3, Vue 3, Vite, Axios.

---

### Task 1: 后端基础环境搭建

**Files:**
- Create: `server/package.json`
- Create: `server/server.js`

- [ ] **Step 1: 初始化后端 package.json**

```json
{
  "name": "marriage-survey-server",
  "version": "1.0.0",
  "main": "server.js",
  "dependencies": {
    "express": "^4.18.2",
    "cors": "^2.8.5",
    "sqlite3": "^5.1.6"
  }
}
```

- [ ] **Step 2: 编写基础 Express 服务代码**

```javascript
const express = require('express');
const cors = require('cors');
const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());

app.get('/health', (req, res) => {
  res.send('OK');
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
});
```

- [ ] **Step 3: 安装依赖并运行测试**

Run: `cd server && npm install && node server.js` (后台运行或另开终端)
Expected: 访问 `http://localhost:3000/health` 返回 "OK"。

- [ ] **Step 4: Commit**

```bash
git add server/package.json server/server.js
git commit -m "chore: setup express server"
```

---

### Task 2: 数据库初始化与模型建立

**Files:**
- Create: `server/database.js`
- Modify: `server/server.js`

- [ ] **Step 1: 编写数据库初始化逻辑**

```javascript
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.resolve(__dirname, 'survey.db');
const db = new sqlite3.Database(dbPath);

db.serialize(() => {
  db.run(`CREATE TABLE IF NOT EXISTS surveys (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    gender TEXT,
    age_group TEXT,
    marital_status TEXT,
    satisfaction INTEGER,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )`);
});

module.exports = db;
```

- [ ] **Step 2: 在 server.js 中引入数据库**

```javascript
// Add at the top of server.js
const db = require('./database');
```

- [ ] **Step 3: 验证数据库文件生成**

Run: `node server/database.js` (临时运行)
Expected: `server/survey.db` 文件被创建。

- [ ] **Step 4: Commit**

```bash
git add server/database.js server/server.js
git commit -m "feat: initialize sqlite database"
```

---

### Task 3: 实现问卷提交 API

**Files:**
- Modify: `server/server.js`

- [ ] **Step 1: 编写 POST /api/surveys 接口**

```javascript
app.post('/api/surveys', (req, res) => {
  const { gender, age_group, marital_status, satisfaction } = req.body;
  const sql = `INSERT INTO surveys (gender, age_group, marital_status, satisfaction) VALUES (?, ?, ?, ?)`;
  db.run(sql, [gender, age_group, marital_status, satisfaction], function(err) {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.status(201).json({ id: this.lastID });
  });
});
```

- [ ] **Step 2: 使用 curl 测试接口**

Run: `curl -X POST -H "Content-Type: application/json" -d '{"gender":"male","age_group":"20-30","marital_status":"single","satisfaction":5}' http://localhost:3000/api/surveys`
Expected: 返回 `{"id": 1}` 且状态码 201。

- [ ] **Step 3: Commit**

```bash
git add server/server.js
git commit -m "feat: add survey submission API"
```

---

### Task 4: 实现统计数据 API

**Files:**
- Modify: `server/server.js`

- [ ] **Step 1: 编写 GET /api/surveys/stats 接口**

```javascript
app.get('/api/surveys/stats', (req, res) => {
  const sql = `SELECT marital_status, COUNT(*) as count FROM surveys GROUP BY marital_status`;
  db.all(sql, [], (err, rows) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    const stats = {};
    rows.forEach(row => {
      stats[row.marital_status] = row.count;
    });
    res.json({
      total: rows.reduce((acc, row) => acc + row.count, 0),
      marital_status_distribution: stats
    });
  });
});
```

- [ ] **Step 2: 测试统计接口**

Run: `curl http://localhost:3000/api/surveys/stats`
Expected: 返回包含统计数据的 JSON。

- [ ] **Step 3: Commit**

```bash
git add server/server.js
git commit -m "feat: add survey statistics API"
```

---

### Task 5: 前端项目初始化

**Files:**
- Create: `client/package.json`
- Create: `client/index.html`
- Create: `client/vite.config.js`

- [ ] **Step 1: 初始化 Vite + Vue 3 环境**

```json
// client/package.json
{
  "name": "marriage-survey-client",
  "version": "1.0.0",
  "scripts": {
    "dev": "vite",
    "build": "vite build"
  },
  "dependencies": {
    "vue": "^3.3.4",
    "axios": "^1.4.0"
  },
  "devDependencies": {
    "@vitejs/plugin-vue": "^4.2.3",
    "vite": "^4.4.5"
  }
}
```

- [ ] **Step 2: 配置 vite.config.js (包含代理)**

```javascript
import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

export default defineConfig({
  plugins: [vue()],
  server: {
    proxy: {
      '/api': 'http://localhost:3000'
    }
  }
});
```

- [ ] **Step 3: 安装依赖**

Run: `cd client && npm install`

- [ ] **Step 4: Commit**

```bash
git add client/package.json client/vite.config.js
git commit -m "chore: initialize vite vue project"
```

---

### Task 6: 编写问卷填写组件

**Files:**
- Create: `client/src/App.vue`
- Create: `client/src/main.js`

- [ ] **Step 1: 编写 App.vue 包含问卷表单**

```vue
<template>
  <div class="container">
    <h1>婚姻状况调查问卷</h1>
    <form @submit.prevent="submitSurvey">
      <div class="field">
        <label>性别：</label>
        <select v-model="form.gender" required>
          <option value="male">男</option>
          <option value="female">女</option>
        </select>
      </div>
      <div class="field">
        <label>年龄段：</label>
        <select v-model="form.age_group" required>
          <option value="under20">20岁以下</option>
          <option value="20-30">20-30岁</option>
          <option value="31-40">31-40岁</option>
          <option value="above40">40岁以上</option>
        </select>
      </div>
      <div class="field">
        <label>婚姻状况：</label>
        <select v-model="form.marital_status" required>
          <option value="single">未婚</option>
          <option value="married">已婚</option>
          <option value="divorced">离异</option>
          <option value="widowed">丧偶</option>
        </select>
      </div>
      <div class="field">
        <label>满意度 (1-5)：</label>
        <input type="number" v-model="form.satisfaction" min="1" max="5" required />
      </div>
      <button type="submit">提交问卷</button>
    </form>
    <div v-if="submitted" class="success">提交成功！感谢您的参与。</div>
    <hr />
    <button @click="showStats = !showStats">{{ showStats ? '隐藏统计' : '查看统计' }}</button>
    <div v-if="showStats">
      <pre>{{ stats }}</pre>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive, onMounted } from 'vue';
import axios from 'axios';

const form = reactive({
  gender: 'male',
  age_group: '20-30',
  marital_status: 'single',
  satisfaction: 5
});
const submitted = ref(false);
const showStats = ref(false);
const stats = ref(null);

const submitSurvey = async () => {
  await axios.post('/api/surveys', form);
  submitted.ref = true;
  fetchStats();
};

const fetchStats = async () => {
  const res = await axios.get('/api/surveys/stats');
  stats.value = res.data;
};

onMounted(fetchStats);
</script>

<style>
.container { max-width: 600px; margin: 0 auto; padding: 20px; font-family: sans-serif; }
.field { margin-bottom: 15px; }
label { display: block; margin-bottom: 5px; }
select, input { width: 100%; padding: 8px; }
button { padding: 10px 20px; cursor: pointer; }
.success { color: green; margin-top: 10px; }
</style>
```

- [ ] **Step 2: 验证前端运行**

Run: `npm run dev`
Expected: 页面显示表单，提交后能更新统计数据。

- [ ] **Step 3: Commit**

```bash
git add client/src/App.vue client/src/main.js
git commit -m "feat: implement survey form and dashboard in App.vue"
```

# 婚姻状况调查问卷系统设计文档

## 1. 项目概述
本项目是一个简单的全栈 Web 应用，旨在收集并统计用户的婚姻状况。用户可以通过前端页面填写问卷，数据将存储在本地 SQLite 数据库中，并提供一个管理界面查看实时统计结果。

## 2. 技术栈
- **前端 (Frontend)**: Vue 3 (Vite), 原生 CSS (Vanilla CSS)。
- **后端 (Backend)**: Node.js, Express。
- **数据库 (Database)**: SQLite (使用 `sqlite3` 或 `better-sqlite3` 库)。

## 3. 功能需求
### 3.1 问卷填写页 (User Side)
- 展示婚姻状况调研问题。
- 表单验证（确保必填项已选）。
- 提交数据到后端 API。
- 提交成功后的反馈（如：感谢页面）。

### 3.2 结果统计页 (Admin Side)
- 获取并展示汇总统计数据（如：各婚姻状态的占比）。
- 实时从数据库中读取最新结果。

## 4. 数据模型
### 4.1 `surveys` 表
| 字段名 | 类型 | 描述 |
| :--- | :--- | :--- |
| id | INTEGER | 主键，自增 |
| gender | TEXT | 性别 (male/female) |
| age_group | TEXT | 年龄段 (under20/20-30/31-40/above40) |
| marital_status | TEXT | 婚姻状况 (single/married/divorced/widowed) |
| satisfaction | INTEGER | 满意度 (1-5) |
| created_at | DATETIME | 记录创建时间，默认当前时间 |

## 5. 接口设计 (API)
### 5.1 提交问卷
- **URL**: `POST /api/surveys`
- **Request Body**:
  ```json
  {
    "gender": "male",
    "age_group": "20-30",
    "marital_status": "single",
    "satisfaction": 4
  }
  ```
- **Response**: `201 Created`

### 5.2 获取统计结果
- **URL**: `GET /api/surveys/stats`
- **Response**:
  ```json
  {
    "total": 100,
    "marital_status_distribution": {
      "single": 30,
      "married": 60,
      "divorced": 7,
      "widowed": 3
    }
  }
  ```

## 6. 部署与运行
- **本地环境**: Node.js v18+。
- **运行方式**: 
  - 后端：`node server.js`
  - 前端：`npm run dev` (或构建后由 Express 托管静态文件)。
- **数据库**: 无需外部依赖，自动创建 `survey.db` 文件。

## 7. 验证标准
- 问卷能够正常提交并存入数据库。
- 统计页面能够正确反映数据库中的数据分布。
- 前后端通信无跨域问题（开发环境下使用 proxy）。

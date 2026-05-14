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
    <button @click="toggleStats">{{ showStats ? '隐藏统计' : '查看统计' }}</button>
    <div v-if="showStats && stats">
      <h3>当前统计结果</h3>
      <p>总参与人数: {{ stats.total }}</p>
      <ul>
        <li v-for="(count, status) in stats.marital_status_distribution" :key="status">
          {{ status }}: {{ count }} ({{ ((count / stats.total) * 100).toFixed(1) }}%)
        </li>
      </ul>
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
  try {
    await axios.post('/api/surveys', form);
    submitted.value = true;
    fetchStats();
    // Reset form success feedback after 3 seconds
    setTimeout(() => { submitted.value = false; }, 3000);
  } catch (err) {
    alert('提交失败，请检查后端服务是否开启');
  }
};

const fetchStats = async () => {
  try {
    const res = await axios.get('/api/surveys/stats');
    stats.value = res.data;
  } catch (err) {
    console.error('获取统计失败', err);
  }
};

const toggleStats = () => {
  showStats.value = !showStats.value;
  if (showStats.value) fetchStats();
};

onMounted(fetchStats);
</script>

<style>
.container { max-width: 600px; margin: 0 auto; padding: 20px; font-family: sans-serif; border: 1px solid #ddd; border-radius: 8px; margin-top: 50px; box-shadow: 0 2px 10px rgba(0,0,0,0.1); }
h1 { text-align: center; color: #333; }
.field { margin-bottom: 15px; }
label { display: block; margin-bottom: 5px; font-weight: bold; }
select, input { width: 100%; padding: 10px; border: 1px solid #ccc; border-radius: 4px; box-sizing: border-box; }
button { width: 100%; padding: 12px; background-color: #42b983; color: white; border: none; border-radius: 4px; cursor: pointer; font-size: 16px; transition: background 0.3s; }
button:hover { background-color: #3aa876; }
.success { color: #155724; background-color: #d4edda; border: 1px solid #c3e6cb; padding: 10px; margin-top: 15px; border-radius: 4px; text-align: center; }
hr { margin: 25px 0; border: 0; border-top: 1px solid #eee; }
pre { background: #f4f4f4; padding: 10px; border-radius: 4px; }
ul { list-style: none; padding: 0; }
li { padding: 8px 0; border-bottom: 1px solid #eee; }
</style>

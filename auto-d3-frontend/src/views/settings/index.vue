<template>
  <div class="settings-container">
    <el-card class="settings-card">
      <template #header>
        <div class="card-header">
          <span>系统设置</span>
        </div>
      </template>
      <el-tabs v-model="activeTab" type="border-card">
        <el-tab-pane label="基本设置" name="basic">
          <el-form :model="basicSettings" label-width="120px">
            <el-form-item label="系统名称">
              <el-input v-model="basicSettings.systemName" />
            </el-form-item>
            <el-form-item label="系统Logo">
              <el-upload
                class="avatar-uploader"
                action="#"
                :show-file-list="false"
                :auto-upload="false"
              >
                <img v-if="basicSettings.logo" :src="basicSettings.logo" class="avatar" />
                <el-icon v-else class="avatar-uploader-icon"><Plus /></el-icon>
              </el-upload>
            </el-form-item>
            <el-form-item label="主题颜色">
              <el-color-picker v-model="basicSettings.themeColor" />
            </el-form-item>
            <el-form-item label="语言">
              <el-select v-model="basicSettings.language" placeholder="请选择语言">
                <el-option label="中文" value="zh-CN" />
                <el-option label="English" value="en-US" />
              </el-select>
            </el-form-item>
            <el-form-item>
              <el-button type="primary" @click="saveBasicSettings">保存设置</el-button>
            </el-form-item>
          </el-form>
        </el-tab-pane>
        
        <el-tab-pane label="安全设置" name="security">
          <el-form :model="securitySettings" label-width="120px">
            <el-form-item label="密码策略">
              <el-switch
                v-model="securitySettings.passwordPolicy"
                active-text="启用"
                inactive-text="禁用"
              />
            </el-form-item>
            <el-form-item label="登录失败次数">
              <el-input-number
                v-model="securitySettings.loginFailures"
                :min="1"
                :max="10"
              />
            </el-form-item>
            <el-form-item label="会话超时时间">
              <el-input-number
                v-model="securitySettings.sessionTimeout"
                :min="5"
                :max="1440"
                :step="5"
              /> 分钟
            </el-form-item>
            <el-form-item>
              <el-button type="primary" @click="saveSecuritySettings">保存设置</el-button>
            </el-form-item>
          </el-form>
        </el-tab-pane>
        
        <el-tab-pane label="邮件设置" name="email">
          <el-form :model="emailSettings" label-width="120px">
            <el-form-item label="SMTP服务器">
              <el-input v-model="emailSettings.smtpServer" />
            </el-form-item>
            <el-form-item label="端口号">
              <el-input-number
                v-model="emailSettings.port"
                :min="1"
                :max="65535"
              />
            </el-form-item>
            <el-form-item label="用户名">
              <el-input v-model="emailSettings.username" />
            </el-form-item>
            <el-form-item label="密码">
              <el-input
                v-model="emailSettings.password"
                type="password"
                show-password
              />
            </el-form-item>
            <el-form-item label="发件人邮箱">
              <el-input v-model="emailSettings.senderEmail" />
            </el-form-item>
            <el-form-item>
              <el-button type="primary" @click="saveEmailSettings">保存设置</el-button>
              <el-button @click="testEmailSettings">测试连接</el-button>
            </el-form-item>
          </el-form>
        </el-tab-pane>
      </el-tabs>
    </el-card>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { ElMessage } from 'element-plus'
import { Plus } from '@element-plus/icons-vue'

// 激活的标签页
const activeTab = ref('basic')

// 基本设置
const basicSettings = ref({
  systemName: '企业管理平台',
  logo: '',
  themeColor: '#409EFF',
  language: 'zh-CN'
})

// 安全设置
const securitySettings = ref({
  passwordPolicy: true,
  loginFailures: 5,
  sessionTimeout: 30
})

// 邮件设置
const emailSettings = ref({
  smtpServer: 'smtp.example.com',
  port: 465,
  username: 'admin@example.com',
  password: 'password',
  senderEmail: 'admin@example.com'
})

// 保存基本设置
const saveBasicSettings = () => {
  ElMessage.success('基本设置已保存')
  // 这里应该调用API保存设置
}

// 保存安全设置
const saveSecuritySettings = () => {
  ElMessage.success('安全设置已保存')
  // 这里应该调用API保存设置
}

// 保存邮件设置
const saveEmailSettings = () => {
  ElMessage.success('邮件设置已保存')
  // 这里应该调用API保存设置
}

// 测试邮件设置
const testEmailSettings = () => {
  ElMessage.info('正在测试邮件连接...')
  // 这里应该调用API测试邮件连接
}

// 组件挂载时获取设置数据
onMounted(() => {
  // 这里应该调用API获取设置数据
})
</script>

<style scoped>
.settings-container {
  padding: 20px;
  background-color: #f5f5f5;
  min-height: 100%;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.avatar-uploader .avatar {
  width: 178px;
  height: 178px;
  display: block;
}

.avatar-uploader-icon {
  font-size: 28px;
  color: #8c939d;
  width: 178px;
  height: 178px;
  text-align: center;
}
</style>
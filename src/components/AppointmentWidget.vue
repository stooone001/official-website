<template>
  <div class="appointment-widget">
    <button class="appointment-button" @click="toggleAppointment">
      <span v-if="!isAppointmentOpen">📅</span>
      <span v-else>✕</span>
    </button>
    
    <div class="appointment-window" :class="{ open: isAppointmentOpen }">
      <div class="appointment-header">
        <h5>在线预约</h5>
        <button class="close-btn" @click="toggleAppointment">✕</button>
      </div>
      
      <div v-if="!isSubmitted" class="appointment-form">
        <div class="form-group">
          <label>预约类型 *</label>
          <select v-model="formData.appointmentType" required>
            <option value="">请选择预约类型</option>
            <option value="service">服务预约</option>
            <option value="demo">产品演示预约</option>
            <option value="consultation">技术咨询</option>
            <option value="other">其他</option>
          </select>
        </div>
        
        <div class="form-group">
          <label>姓名 *</label>
          <input 
            type="text" 
            v-model="formData.name"
            placeholder="请输入您的姓名"
            required
          >
        </div>
        
        <div class="form-group">
          <label>联系电话 *</label>
          <input 
            type="tel" 
            v-model="formData.phone"
            placeholder="请输入您的联系电话"
            required
          >
        </div>
        
        <div class="form-group">
          <label>电子邮箱</label>
          <input 
            type="email" 
            v-model="formData.email"
            placeholder="请输入您的电子邮箱"
          >
        </div>
        
        <div class="form-group">
          <label>公司名称</label>
          <input 
            type="text" 
            v-model="formData.company"
            placeholder="请输入您的公司名称"
          >
        </div>
        
        <div class="form-group">
          <label>预约日期 *</label>
          <input 
            type="date" 
            v-model="formData.date"
            :min="minDate"
            required
          >
        </div>
        
        <div class="form-group">
          <label>预约时间 *</label>
          <select v-model="formData.time" required>
            <option value="">请选择时间</option>
            <option value="09:00">09:00 - 10:00</option>
            <option value="10:00">10:00 - 11:00</option>
            <option value="11:00">11:00 - 12:00</option>
            <option value="14:00">14:00 - 15:00</option>
            <option value="15:00">15:00 - 16:00</option>
            <option value="16:00">16:00 - 17:00</option>
            <option value="17:00">17:00 - 18:00</option>
          </select>
        </div>
        
        <div class="form-group">
          <label>感兴趣的产品/服务</label>
          <select v-model="formData.interest">
            <option value="">请选择</option>
            <option value="smartTown">智能小镇管理系统</option>
            <option value="bigData">大数据管理系统</option>
            <option value="custom">定制化开发服务</option>
            <option value="maintenance">系统维护服务</option>
            <option value="consulting">技术咨询服务</option>
            <option value="other">其他</option>
          </select>
        </div>
        
        <div class="form-group">
          <label>留言内容</label>
          <textarea 
            v-model="formData.message"
            placeholder="请描述您的需求或问题..."
            rows="4"
          ></textarea>
        </div>
        
        <button class="submit-btn" @click="submitForm">提交预约</button>
      </div>
      
      <div v-if="isSubmitted" class="success-message">
        <h3>✓ 预约成功！</h3>
        <p>感谢您的预约，我们的工作人员将在24小时内与您联系确认。</p>
        <p>预约编号：{{ appointmentId }}</p>
        <button class="submit-btn" @click="resetForm">返回</button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'AppointmentWidget',
  data() {
    return {
      isAppointmentOpen: false,
      isSubmitted: false,
      appointmentId: '',
      formData: {
        appointmentType: '',
        name: '',
        phone: '',
        email: '',
        company: '',
        date: '',
        time: '',
        interest: '',
        message: ''
      }
    }
  },
  computed: {
    minDate() {
      const today = new Date()
      return today.toISOString().split('T')[0]
    }
  },
  methods: {
    toggleAppointment() {
      this.isAppointmentOpen = !this.isAppointmentOpen
    },
    submitForm() {
      if (!this.validateForm()) {
        alert('请填写必填项！')
        return
      }
      
      this.appointmentId = 'APT' + Date.now().toString().slice(-8)
      
      console.log('预约数据:', this.formData)
      console.log('预约编号:', this.appointmentId)
      
      this.isSubmitted = true
    },
    validateForm() {
      return (
        this.formData.appointmentType &&
        this.formData.name &&
        this.formData.phone &&
        this.formData.date &&
        this.formData.time
      )
    },
    resetForm() {
      this.formData = {
        appointmentType: '',
        name: '',
        phone: '',
        email: '',
        company: '',
        date: '',
        time: '',
        interest: '',
        message: ''
      }
      this.isSubmitted = false
      this.isAppointmentOpen = false
    }
  }
}
</script>
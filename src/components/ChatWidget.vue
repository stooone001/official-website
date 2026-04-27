<template>
  <div class="chat-widget">
    <button class="chat-button" @click="toggleChat">
      <span v-if="!isChatOpen">💬</span>
      <span v-else>✕</span>
    </button>
    
    <div class="chat-window" :class="{ open: isChatOpen }">
      <div class="chat-header">
        <h5>在线客服</h5>
        <button class="close-btn" @click="toggleChat">✕</button>
      </div>
      
      <div class="chat-messages" ref="messagesContainer">
        <div v-if="messages.length === 0" class="chat-message agent">
          <div class="message-content">
            您好！欢迎咨询，请问有什么可以帮助您的？
          </div>
        </div>
        
        <div 
          v-for="(message, index) in messages" 
          :key="index"
          class="chat-message"
          :class="message.type"
        >
          <div class="message-content">
            {{ message.content }}
          </div>
        </div>
        
        <div v-if="isTyping" class="chat-message agent">
          <div class="message-content">
            客服正在输入...
          </div>
        </div>
      </div>
      
      <div class="chat-input">
        <input 
          type="text" 
          v-model="inputMessage"
          placeholder="请输入您的问题..."
          @keyup.enter="sendMessage"
        >
        <button @click="sendMessage">➤</button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'ChatWidget',
  data() {
    return {
      isChatOpen: false,
      inputMessage: '',
      messages: [],
      isTyping: false,
      autoReplies: [
        '感谢您的咨询！我们的客服人员会尽快为您提供帮助。',
        '您好，请问您对我们的哪个产品或服务感兴趣？',
        '我们提供7x24小时服务，您可以随时联系我们。',
        '如果您有紧急问题，也可以拨打我们的客服热线：888-888-888。',
        '感谢您的耐心等待，我正在为您查询相关信息。'
      ]
    }
  },
  methods: {
    toggleChat() {
      this.isChatOpen = !this.isChatOpen
    },
    sendMessage() {
      if (!this.inputMessage.trim()) return
      
      this.messages.push({
        type: 'user',
        content: this.inputMessage
      })
      
      const userMessage = this.inputMessage
      this.inputMessage = ''
      
      this.scrollToBottom()
      
      this.isTyping = true
      
      setTimeout(() => {
        this.isTyping = false
        this.autoReply(userMessage)
        this.scrollToBottom()
      }, 1000 + Math.random() * 2000)
    },
    autoReply(userMessage) {
      let reply = ''
      
      if (userMessage.includes('价格') || userMessage.includes('多少钱')) {
        reply = '关于价格信息，我们的产品价格根据具体需求有所不同。建议您详细描述您的需求，或者预约我们的产品演示，我们的销售顾问会为您提供详细报价。'
      } else if (userMessage.includes('预约') || userMessage.includes('演示')) {
        reply = '您可以通过页面左下角的"在线预约"功能进行预约，选择您感兴趣的服务类型和时间，我们会尽快安排专人与您联系。'
      } else if (userMessage.includes('电话') || userMessage.includes('联系')) {
        reply = '您可以通过以下方式联系我们：\n客服热线：888-888-888\n电子邮箱：xxx@163.com\n我们提供7x24小时服务。'
      } else if (userMessage.includes('产品') || userMessage.includes('软件')) {
        reply = '我们提供多种软件产品和解决方案，包括智能小镇管理系统和大数据管理系统等。您可以访问"软件产品"页面了解详情，或者预约产品演示。'
      } else if (userMessage.includes('服务')) {
        reply = '我们提供专业的IT服务，包括技术支持、系统维护、定制开发等。您可以在"相关服务"页面了解更多详情。'
      } else {
        reply = this.autoReplies[Math.floor(Math.random() * this.autoReplies.length)]
      }
      
      this.messages.push({
        type: 'agent',
        content: reply
      })
    },
    scrollToBottom() {
      this.$nextTick(() => {
        const container = this.$refs.messagesContainer
        if (container) {
          container.scrollTop = container.scrollHeight
        }
      })
    }
  }
}
</script>
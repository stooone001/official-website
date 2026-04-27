<<<<<<< Updated upstream
<template>
  <div id="Software">大数据管理系统</div>
</template>
<script setup name="bigData"></script>

=======
<template>
    <div id="bigData">
        <!-- 产品标题 -->
        <div class="product-header">
            <h1>{{ $t('software.bigData.title') }}</h1>
            <p class="subtitle">{{ $t('software.bigData.subtitle') }}</p>
        </div>
        
        <!-- 产品展示区 -->
        <div class="product-showcase">
            <!-- 视频介绍区域 -->
            <div class="showcase-section">
                <h3 class="section-title">{{ $t('software.bigData.videoTitle') }}</h3>
                <div class="video-container">
                    <div class="video-placeholder" v-if="!videoPlaying">
                        <div class="video-content">
                            <div class="play-button" @click="playVideo">
                                <span class="glyphicon glyphicon-play-circle"></span>
                            </div>
                            <p class="video-desc">点击播放产品介绍视频</p>
                        </div>
                        <img class="video-thumbnail" src="@/assets/img/banner1.png" alt="Video Thumbnail">
                    </div>
                    <video 
                        v-else
                        class="product-video"
                        controls
                        :poster="require('@/assets/img/banner1.png')"
                    >
                        <source src="https://www.w3schools.com/html/movie.mp4" type="video/mp4">
                        您的浏览器不支持视频播放
                    </video>
                </div>
            </div>

            <!-- 3D 展示区域 -->
            <div class="showcase-section">
                <h3 class="section-title">{{ $t('software.bigData.modelTitle') }}</h3>
                <p class="section-desc">{{ $t('software.bigData.modelDesc') }}</p>
                <div class="model-3d-container">
                    <div 
                        class="model-3d" 
                        :style="transformStyle"
                        @mousedown="startRotate"
                        @touchstart="startRotate"
                    >
                        <div class="model-face model-front">
                            <div class="model-content">
                            <div class="data-visual">
                                <div class="data-bar" style="height: 60%;"></div>
                                <div class="data-bar" style="height: 80%;"></div>
                                <div class="data-bar" style="height: 45%;"></div>
                                <div class="data-bar" style="height: 90%;"></div>
                                <div class="data-bar" style="height: 70%;"></div>
                            </div>
                            <div class="model-label">Analytics</div>
                            </div>
                        </div>
                        <div class="model-face model-back">
                            <div class="model-content">
                            <div class="data-visual">
                                <div class="data-circle">
                                    <div class="data-circle-inner">85%</div>
                                </div>
                            </div>
                            <div class="model-label">Insights</div>
                            </div>
                        </div>
                        <div class="model-face model-right">
                            <div class="model-content">
                            <div class="data-grid">
                                <div class="grid-item"></div>
                                <div class="grid-item"></div>
                                <div class="grid-item"></div>
                                <div class="grid-item"></div>
                                <div class="grid-item"></div>
                                <div class="grid-item"></div>
                                <div class="grid-item"></div>
                                <div class="grid-item"></div>
                                <div class="grid-item"></div>
                            </div>
                            <div class="model-label">Data Grid</div>
                            </div>
                        </div>
                        <div class="model-face model-left">
                            <div class="model-content">
                            <div class="data-flow">
                                <div class="flow-node"></div>
                                <div class="flow-line"></div>
                                <div class="flow-node"></div>
                                <div class="flow-line"></div>
                                <div class="flow-node"></div>
                            </div>
                            <div class="model-label">Flow</div>
                            </div>
                        </div>
                        <div class="model-face model-top">
                            <div class="model-content">
                            <div class="data-pie">
                                <div class="pie-slice slice-1"></div>
                                <div class="pie-slice slice-2"></div>
                                <div class="pie-slice slice-3"></div>
                                <div class="pie-center"></div>
                            </div>
                            <div class="model-label">Chart</div>
                            </div>
                        </div>
                        <div class="model-face model-bottom">
                            <div class="model-content">
                            <div class="data-cloud">
                                <div class="cloud-icon">
                                    <span class="glyphicon glyphicon-cloud"></span>
                                </div>
                            </div>
                            <div class="model-label">Cloud</div>
                            </div>
                        </div>
                    </div>
                    <div class="auto-rotate-btn" @click="toggleAutoRotate">
                        {{ isAutoRotating ? '停止自动旋转' : '开始自动旋转' }}
                    </div>
                </div>
            </div>
        </div>

        <!-- 产品描述 -->
        <div class="product-description">
            <div class="description-content">
                <h3 class="section-title">产品概述</h3>
                <p>{{ $t('software.bigData.desc') }}</p>
            </div>
        </div>

        <!-- 功能特点 -->
        <div class="product-features">
            <h3 class="section-title text-center">核心功能</h3>
            <div class="features-grid">
                <div 
                    class="feature-item wow fadeInUp"
                    v-for="(feature, index) in $t('software.bigData.features')"
                    :key="index"
                >
                    <div class="feature-icon">
                        <span class="glyphicon glyphicon-signal"></span>
                    </div>
                    <p class="feature-text">{{ feature }}</p>
                </div>
            </div>
        </div>
    </div>
</template>
<script>
import { WOW } from "wowjs";
export default {
    name: 'bigData',
    data() {
        return {
            rotateX: -15,
            rotateY: 45,
            isDragging: false,
            lastX: 0,
            lastY: 0,
            isAutoRotating: false,
            autoRotateInterval: null,
            videoPlaying: true
        }
    },
    computed: {
        transformStyle() {
            return {
                transform: `rotateX(${this.rotateX}deg) rotateY(${this.rotateY}deg)`
            }
        }
    },
    mounted() {
        var wow = new WOW();
        wow.init();
    },
    beforeDestroy() {
        if (this.autoRotateInterval) {
            clearInterval(this.autoRotateInterval);
        }
    },
    methods: {
        startRotate(e) {
            this.isDragging = true;
            this.lastX = e.clientX || e.touches[0].clientX;
            this.lastY = e.clientY || e.touches[0].clientY;
            
            const handleMove = (event) => {
                if (this.isDragging) {
                    const currentX = event.clientX || event.touches[0].clientX;
                    const currentY = event.clientY || event.touches[0].clientY;
                    const deltaX = currentX - this.lastX;
                    const deltaY = currentY - this.lastY;
                    
                    this.rotateY += deltaX * 0.5;
                    this.rotateX -= deltaY * 0.5;
                    
                    this.lastX = currentX;
                    this.lastY = currentY;
                }
            };
            
            const handleUp = () => {
                this.isDragging = false;
                document.removeEventListener('mousemove', handleMove);
                document.removeEventListener('mouseup', handleUp);
                document.removeEventListener('touchmove', handleMove);
                document.removeEventListener('touchend', handleUp);
            };
            
            document.addEventListener('mousemove', handleMove);
            document.addEventListener('mouseup', handleUp);
            document.addEventListener('touchmove', handleMove);
            document.addEventListener('touchend', handleUp);
        },
        toggleAutoRotate() {
            if (this.isAutoRotating) {
                clearInterval(this.autoRotateInterval);
                this.isAutoRotating = false;
            } else {
                this.isAutoRotating = true;
                this.autoRotateInterval = setInterval(() => {
                    this.rotateY += 1;
                }, 30);
            }
        },
        playVideo() {
            this.videoPlaying = false;
            this.$nextTick(() => {
                const video = this.$el.querySelector('.product-video');
                if (video) {
                    video.play();
                }
            });
        }
    }
}
</script>
<style scoped>
#bigData {
    width: 100%;
    min-height: 500px;
}

.product-header {
    text-align: center;
    padding: 40px 20px;
    background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
    color: #fff;
}

.product-header h1 {
    font-size: 36px;
    margin-bottom: 10px;
}

.product-header .subtitle {
    font-size: 18px;
    opacity: 0.9;
}

.product-showcase {
    max-width: 1200px;
    margin: 0 auto;
    padding: 40px 20px;
}

.showcase-section {
    margin-bottom: 60px;
}

.section-title {
    font-size: 28px;
    color: #333;
    margin-bottom: 15px;
    font-weight: bold;
}

.section-desc {
    color: #999;
    margin-bottom: 30px;
}

.text-center {
    text-align: center;
}

/* 视频容器 */
.video-container {
    width: 100%;
    max-width: 800px;
    margin: 0 auto;
    border-radius: 10px;
    overflow: hidden;
    box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
}

.video-placeholder {
    position: relative;
    width: 100%;
    height: 450px;
    cursor: pointer;
}

.video-thumbnail {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.video-content {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    background: rgba(0, 0, 0, 0.3);
    transition: background 0.3s;
}

.video-content:hover {
    background: rgba(0, 0, 0, 0.5);
}

.play-button {
    width: 100px;
    height: 100px;
    background: rgba(255, 255, 255, 0.9);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    transition: all 0.3s;
}

.play-button .glyphicon {
    font-size: 50px;
    color: #f5576c;
    margin-left: 10px;
}

.video-content:hover .play-button {
    transform: scale(1.1);
    background: #fff;
}

.video-desc {
    margin-top: 20px;
    color: #fff;
    font-size: 18px;
}

.product-video {
    width: 100%;
    display: block;
}

/* 3D 模型容器 */
.model-3d-container {
    perspective: 1000px;
    display: flex;
    flex-direction: column;
    align-items: center;
}

.model-3d {
    width: 250px;
    height: 250px;
    position: relative;
    transform-style: preserve-3d;
    transition: transform 0.1s ease-out;
    cursor: grab;
}

.model-3d:active {
    cursor: grabbing;
}

.model-face {
    position: absolute;
    width: 250px;
    height: 250px;
    border: 2px solid #f093fb;
    background: linear-gradient(135deg, #fce4ec 0%, #f8bbd9 100%);
    display: flex;
    align-items: center;
    justify-content: center;
    backface-visibility: visible;
}

.model-content {
    width: 100%;
    height: 100%;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    position: relative;
}

.model-label {
    position: absolute;
    bottom: 10px;
    background: rgba(245, 87, 108, 0.8);
    color: #fff;
    padding: 5px 15px;
    border-radius: 20px;
    font-size: 12px;
}

.model-front {
    transform: translateZ(125px);
}

.model-back {
    transform: rotateY(180deg) translateZ(125px);
}

.model-right {
    transform: rotateY(90deg) translateZ(125px);
}

.model-left {
    transform: rotateY(-90deg) translateZ(125px);
}

.model-top {
    transform: rotateX(90deg) translateZ(125px);
}

.model-bottom {
    transform: rotateX(-90deg) translateZ(125px);
}

/* 数据可视化样式 */
.data-visual {
    display: flex;
    align-items: flex-end;
    justify-content: center;
    gap: 15px;
    height: 150px;
    width: 100%;
    padding: 20px;
}

.data-bar {
    width: 30px;
    background: linear-gradient(to top, #f093fb, #f5576c);
    border-radius: 5px 5px 0 0;
    transition: height 0.5s ease;
}

.data-circle {
    width: 120px;
    height: 120px;
    border-radius: 50%;
    background: conic-gradient(#f093fb 0deg, #f5576c 306deg, #f8bbd9 306deg);
    display: flex;
    align-items: center;
    justify-content: center;
}

.data-circle-inner {
    width: 80px;
    height: 80px;
    background: #fff;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-weight: bold;
    color: #f5576c;
    font-size: 18px;
}

.data-grid {
    display: grid;
    grid-template-columns: repeat(3, 50px);
    gap: 10px;
}

.grid-item {
    width: 50px;
    height: 50px;
    background: linear-gradient(135deg, #f093fb, #f5576c);
    border-radius: 8px;
    animation: pulse 2s infinite;
}

.grid-item:nth-child(2) {
    animation-delay: 0.2s;
}

.grid-item:nth-child(3) {
    animation-delay: 0.4s;
}

.grid-item:nth-child(4) {
    animation-delay: 0.1s;
}

.grid-item:nth-child(5) {
    animation-delay: 0.3s;
}

.grid-item:nth-child(6) {
    animation-delay: 0.5s;
}

@keyframes pulse {
    0%, 100% { opacity: 1; transform: scale(1); }
    50% { opacity: 0.7; transform: scale(0.95); }
}

.data-flow {
    display: flex;
    align-items: center;
    justify-content: center;
}

.flow-node {
    width: 40px;
    height: 40px;
    background: linear-gradient(135deg, #f093fb, #f5576c);
    border-radius: 50%;
}

.flow-line {
    width: 40px;
    height: 4px;
    background: linear-gradient(90deg, #f093fb, #f5576c);
}

.data-pie {
    position: relative;
    width: 130px;
    height: 130px;
}

.pie-slice {
    position: absolute;
    width: 100%;
    height: 100%;
    border-radius: 50%;
    clip: rect(0, 130px, 130px, 65px);
}

.slice-1 {
    background: #f093fb;
    transform: rotate(0deg);
}

.slice-2 {
    background: #f5576c;
    transform: rotate(120deg);
}

.slice-3 {
    background: #f8bbd9;
    transform: rotate(240deg);
}

.pie-center {
    position: absolute;
    width: 60px;
    height: 60px;
    background: #fff;
    border-radius: 50%;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
}

.data-cloud {
    display: flex;
    align-items: center;
    justify-content: center;
}

.cloud-icon {
    font-size: 80px;
    color: #f5576c;
}

.auto-rotate-btn {
    margin-top: 30px;
    padding: 12px 30px;
    background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
    color: #fff;
    border: none;
    border-radius: 25px;
    cursor: pointer;
    font-size: 14px;
    transition: all 0.3s;
}

.auto-rotate-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 20px rgba(245, 87, 108, 0.4);
}

/* 产品描述 */
.product-description {
    background: #f8f9fa;
    padding: 60px 20px;
}

.description-content {
    max-width: 1000px;
    margin: 0 auto;
}

.description-content p {
    font-size: 16px;
    line-height: 2;
    color: #666;
}

/* 功能特点 */
.product-features {
    max-width: 1200px;
    margin: 0 auto;
    padding: 60px 20px;
}

.features-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
    gap: 30px;
    margin-top: 40px;
}

.feature-item {
    text-align: center;
    padding: 30px;
    background: #fff;
    border-radius: 10px;
    box-shadow: 0 5px 20px rgba(0, 0, 0, 0.05);
    transition: all 0.3s;
}

.feature-item:hover {
    transform: translateY(-5px);
    box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
}

.feature-icon {
    width: 80px;
    height: 80px;
    margin: 0 auto 20px;
    background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
}

.feature-icon .glyphicon {
    font-size: 36px;
    color: #fff;
}

.feature-text {
    font-size: 16px;
    color: #333;
    font-weight: 500;
}

@media screen and (max-width: 768px) {
    .product-header h1 {
        font-size: 28px;
    }
    
    .product-header .subtitle {
        font-size: 14px;
    }
    
    .model-3d {
        width: 180px;
        height: 180px;
    }
    
    .model-face {
        width: 180px;
        height: 180px;
    }
    
    .model-front {
        transform: translateZ(90px);
    }
    
    .model-back {
        transform: rotateY(180deg) translateZ(90px);
    }
    
    .model-right {
        transform: rotateY(90deg) translateZ(90px);
    }
    
    .model-left {
        transform: rotateY(-90deg) translateZ(90px);
    }
    
    .model-top {
        transform: rotateX(90deg) translateZ(90px);
    }
    
    .model-bottom {
        transform: rotateX(-90deg) translateZ(90px);
    }
    
    .video-placeholder {
        height: 250px;
    }
    
    .play-button {
        width: 70px;
        height: 70px;
    }
    
    .play-button .glyphicon {
        font-size: 35px;
    }
    
    .data-visual {
        gap: 8px;
        height: 100px;
    }
    
    .data-bar {
        width: 20px;
    }
    
    .data-circle {
        width: 80px;
        height: 80px;
    }
    
    .data-circle-inner {
        width: 50px;
        height: 50px;
        font-size: 14px;
    }
    
    .data-grid {
        grid-template-columns: repeat(3, 35px);
        gap: 8px;
    }
    
    .grid-item {
        width: 35px;
        height: 35px;
    }
    
    .data-pie {
        width: 100px;
        height: 100px;
    }
    
    .pie-slice {
        clip: rect(0, 100px, 100px, 50px);
    }
    
    .pie-center {
        width: 45px;
        height: 45px;
    }
    
    .cloud-icon {
        font-size: 60px;
    }
}
</style>
>>>>>>> Stashed changes

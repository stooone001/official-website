<<<<<<< Updated upstream
<template>
  <div id="smartTown">智能小镇管理系统</div>
</template>

<script setup name="smartTown"></script>

=======
<template>
    <div id="smartTown">
        <!-- 产品标题 -->
        <div class="product-header">
            <h1>{{ $t('software.smartTown.title') }}</h1>
            <p class="subtitle">{{ $t('software.smartTown.subtitle') }}</p>
        </div>
        
        <!-- 产品展示区 -->
        <div class="product-showcase">
            <!-- 3D 展示区域 -->
            <div class="showcase-section">
                <h3 class="section-title">{{ $t('software.smartTown.modelTitle') }}</h3>
                <p class="section-desc">{{ $t('software.smartTown.modelDesc') }}</p>
                <div class="model-3d-container">
                    <div 
                        class="model-3d" 
                        :style="transformStyle"
                        @mousedown="startRotate"
                        @touchstart="startRotate"
                    >
                        <div class="model-face model-front">
                            <div class="model-content">
                            <img src="@/assets/img/img1.png" alt="Smart Town System">
                            <div class="model-label">Front View</div>
                            </div>
                        </div>
                        <div class="model-face model-back">
                            <div class="model-content">
                            <img src="@/assets/img/service1.jpg" alt="Smart Town System Back">
                            <div class="model-label">Back View</div>
                            </div>
                        </div>
                        <div class="model-face model-right">
                            <div class="model-content">
                            <img src="@/assets/img/service2.jpg" alt="Smart Town System Right">
                            <div class="model-label">Right View</div>
                            </div>
                        </div>
                        <div class="model-face model-left">
                            <div class="model-content">
                            <img src="@/assets/img/service3.jpg" alt="Smart Town System Left">
                            <div class="model-label">Left View</div>
                            </div>
                        </div>
                        <div class="model-face model-top">
                            <div class="model-content">
                            <img src="@/assets/img/service4.jpg" alt="Smart Town System Top">
                            <div class="model-label">Top View</div>
                            </div>
                        </div>
                        <div class="model-face model-bottom">
                            <div class="model-content">
                            <img src="@/assets/img/skill.png" alt="Smart Town System Bottom">
                            <div class="model-label">Bottom View</div>
                            </div>
                        </div>
                    </div>
                    <div class="auto-rotate-btn" @click="toggleAutoRotate">
                        {{ isAutoRotating ? '停止自动旋转' : '开始自动旋转' }}
                    </div>
                </div>
            </div>

            <!-- 视频介绍区域 -->
            <div class="showcase-section">
                <h3 class="section-title">{{ $t('software.smartTown.videoTitle') }}</h3>
                <div class="video-container">
                    <div class="video-placeholder" v-if="!videoPlaying">
                        <div class="video-content">
                            <div class="play-button" @click="playVideo">
                                <span class="glyphicon glyphicon-play-circle"></span>
                            </div>
                            <p class="video-desc">点击播放产品介绍视频</p>
                        </div>
                        <img class="video-thumbnail" src="@/assets/img/img1.png" alt="Video Thumbnail">
                    </div>
                    <video 
                        v-else
                        class="product-video"
                        controls
                        :poster="require('@/assets/img/img1.png')"
                    >
                        <source src="https://www.w3schools.com/html/mov_bbb.mp4" type="video/mp4">
                        您的浏览器不支持视频播放
                    </video>
                </div>
            </div>
        </div>

        <!-- 产品描述 -->
        <div class="product-description">
            <div class="description-content">
                <h3 class="section-title">产品概述</h3>
                <p>{{ $t('software.smartTown.desc') }}</p>
            </div>
        </div>

        <!-- 功能特点 -->
        <div class="product-features">
            <h3 class="section-title text-center">核心功能</h3>
            <div class="features-grid">
                <div 
                    class="feature-item wow fadeInUp"
                    v-for="(feature, index) in $t('software.smartTown.features')"
                    :key="index"
                >
                    <div class="feature-icon">
                        <span class="glyphicon glyphicon-ok-sign"></span>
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
    name: 'smartTown',
    data() {
        return {
            rotateX: -20,
            rotateY: 0,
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
#smartTown {
    width: 100%;
    min-height: 500px;
}

.product-header {
    text-align: center;
    padding: 40px 20px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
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

/* 3D 模型容器 */
.model-3d-container {
    perspective: 1000px;
    display: flex;
    flex-direction: column;
    align-items: center;
}

.model-3d {
    width: 300px;
    height: 300px;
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
    width: 300px;
    height: 300px;
    border: 2px solid #ddd;
    background: #fff;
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

.model-content img {
    width: 80%;
    height: 80%;
    object-fit: contain;
}

.model-label {
    position: absolute;
    bottom: 10px;
    background: rgba(0, 0, 0, 0.7);
    color: #fff;
    padding: 5px 15px;
    border-radius: 20px;
    font-size: 12px;
}

.model-front {
    transform: translateZ(150px);
}

.model-back {
    transform: rotateY(180deg) translateZ(150px);
}

.model-right {
    transform: rotateY(90deg) translateZ(150px);
}

.model-left {
    transform: rotateY(-90deg) translateZ(150px);
}

.model-top {
    transform: rotateX(90deg) translateZ(150px);
}

.model-bottom {
    transform: rotateX(-90deg) translateZ(150px);
}

.auto-rotate-btn {
    margin-top: 30px;
    padding: 12px 30px;
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    color: #fff;
    border: none;
    border-radius: 25px;
    cursor: pointer;
    font-size: 14px;
    transition: all 0.3s;
}

.auto-rotate-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 5px 20px rgba(102, 126, 234, 0.4);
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
    color: #667eea;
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
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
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
        width: 200px;
        height: 200px;
    }
    
    .model-face {
        width: 200px;
        height: 200px;
    }
    
    .model-front {
        transform: translateZ(100px);
    }
    
    .model-back {
        transform: rotateY(180deg) translateZ(100px);
    }
    
    .model-right {
        transform: rotateY(90deg) translateZ(100px);
    }
    
    .model-left {
        transform: rotateY(-90deg) translateZ(100px);
    }
    
    .model-top {
        transform: rotateX(90deg) translateZ(100px);
    }
    
    .model-bottom {
        transform: rotateX(-90deg) translateZ(100px);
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
}
</style>
>>>>>>> Stashed changes

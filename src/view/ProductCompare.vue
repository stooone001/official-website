<template>
    <div id="ProductCompare" class="container">
        <div class="row">
            <div class="col-xs-12">
                <h2 class="page-title text-center wow fadeInUp">产品对比中心</h2>
                <p class="page-desc text-center wow fadeInUp" data-wow-delay="0.2s">选择产品进行对比，帮助您做出最佳购买决策</p>
            </div>
        </div>

        <div class="row">
            <div class="col-xs-12 product-selection wow fadeInUp" data-wow-delay="0.4s">
                <h4>请选择要对比的产品（最多选择3个）：</h4>
                <div class="checkbox-group">
                    <label v-for="(product, index) in productList" :key="index" class="checkbox-label">
                        <input type="checkbox" v-model="selectedProducts" :value="product" @change="handleSelection">
                        <span>{{ product.name }}</span>
                    </label>
                </div>
            </div>
        </div>

        <div class="row" v-if="selectedProducts.length > 0">
            <div class="col-xs-12 wow fadeInUp" data-wow-delay="0.6s">
                <h3 class="text-center comparison-title">产品对比结果</h3>
                <div class="table-responsive">
                    <table class="table table-bordered comparison-table">
                        <thead>
                            <tr>
                                <th class="feature-header">特性</th>
                                <th v-for="(product, index) in selectedProducts" :key="index" class="text-center">
                                    <img :src="product.logo" :alt="product.name" class="product-logo">
                                    <br>
                                    <strong>{{ product.name }}</strong>
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td class="feature-name">价格</td>
                                <td v-for="(product, index) in selectedProducts" :key="index" class="text-center">
                                    <span class="price">{{ product.price }}</span>
                                </td>
                            </tr>
                            <tr>
                                <td class="feature-name">版本</td>
                                <td v-for="(product, index) in selectedProducts" :key="index" class="text-center">
                                    {{ product.version }}
                                </td>
                            </tr>
                            <tr>
                                <td class="feature-name">支持平台</td>
                                <td v-for="(product, index) in selectedProducts" :key="index" class="text-center">
                                    {{ product.platform }}
                                </td>
                            </tr>
                            <tr>
                                <td class="feature-name">用户数量</td>
                                <td v-for="(product, index) in selectedProducts" :key="index" class="text-center">
                                    {{ product.users }}
                                </td>
                            </tr>
                            <tr>
                                <td class="feature-name">数据存储</td>
                                <td v-for="(product, index) in selectedProducts" :key="index" class="text-center">
                                    {{ product.storage }}
                                </td>
                            </tr>
                            <tr>
                                <td class="feature-name">API调用次数</td>
                                <td v-for="(product, index) in selectedProducts" :key="index" class="text-center">
                                    {{ product.apiCalls }}
                                </td>
                            </tr>
                            <tr>
                                <td class="feature-name">技术支持</td>
                                <td v-for="(product, index) in selectedProducts" :key="index" class="text-center">
                                    {{ product.support }}
                                </td>
                            </tr>
                            <tr>
                                <td class="feature-name">主要功能</td>
                                <td v-for="(product, index) in selectedProducts" :key="index" class="text-left">
                                    <ul class="feature-list">
                                        <li v-for="(feature, fIndex) in product.features" :key="fIndex">
                                            {{ feature }}
                                        </li>
                                    </ul>
                                </td>
                            </tr>
                            <tr>
                                <td class="feature-name">适用场景</td>
                                <td v-for="(product, index) in selectedProducts" :key="index" class="text-left">
                                    {{ product.scenario }}
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>

        <div class="row" v-else>
            <div class="col-xs-12 text-center no-selection wow fadeInUp">
                <p>请从上方选择产品进行对比</p>
            </div>
        </div>

        <div class="row">
            <div class="col-xs-12 text-center wow fadeInUp" data-wow-delay="0.8s">
                <button class="btn btn-primary btn-lg" @click="resetComparison">重置对比</button>
            </div>
        </div>
    </div>
</template>
<script>
import { WOW } from "wowjs";
export default {
    name: 'ProductCompare',
    data(){
        return{
            productList: [
                {
                    id: 1,
                    name: '智能小镇管理系统',
                    logo: require('@/assets/img/logo_black.png'),
                    price: '¥88,000/年',
                    version: 'v3.2.0',
                    platform: 'Windows, Linux, iOS, Android',
                    users: '无限用户',
                    storage: '100GB',
                    apiCalls: '10万次/月',
                    support: '7x24小时专属客服',
                    features: [
                        '智能门禁管理',
                        '视频监控集成',
                        '停车管理系统',
                        '物业管理',
                        '能耗监测',
                        '设备维护管理'
                    ],
                    scenario: '适用于智慧城市、智慧园区、智慧社区等大型综合管理场景'
                },
                {
                    id: 2,
                    name: '大数据管理系统',
                    logo: require('@/assets/img/logo_black.png'),
                    price: '¥128,000/年',
                    version: 'v5.1.0',
                    platform: 'Windows, Linux, macOS',
                    users: '500用户',
                    storage: '1TB',
                    apiCalls: '50万次/月',
                    support: '技术专家团队支持',
                    features: [
                        '数据采集与清洗',
                        '数据分析与挖掘',
                        '数据可视化报表',
                        '机器学习模型',
                        '实时数据处理',
                        '数据安全与备份'
                    ],
                    scenario: '适用于企业数据分析、市场研究、商业智能等数据密集型场景'
                },
                {
                    id: 3,
                    name: '企业ERP系统',
                    logo: require('@/assets/img/logo_black.png'),
                    price: '¥68,000/年',
                    version: 'v2.8.0',
                    platform: 'Windows, Web',
                    users: '100用户',
                    storage: '50GB',
                    apiCalls: '1万次/月',
                    support: '工作日技术支持',
                    features: [
                        '财务管理',
                        '库存管理',
                        '采购管理',
                        '销售管理',
                        '生产计划',
                        '人力资源管理'
                    ],
                    scenario: '适用于中小型企业全面资源规划和管理'
                },
                {
                    id: 4,
                    name: '客户关系管理系统',
                    logo: require('@/assets/img/logo_black.png'),
                    price: '¥38,000/年',
                    version: 'v4.0.0',
                    platform: 'Web, iOS, Android',
                    users: '50用户',
                    storage: '20GB',
                    apiCalls: '5万次/月',
                    support: '在线客服支持',
                    features: [
                        '客户信息管理',
                        '销售机会跟踪',
                        '营销自动化',
                        '客户服务工单',
                        '数据分析报表',
                        '移动端支持'
                    ],
                    scenario: '适用于销售型企业客户关系维护和销售管理'
                }
            ],
            selectedProducts: []
        }
    },
    methods: {
        handleSelection(){
            if(this.selectedProducts.length > 3){
                this.selectedProducts = this.selectedProducts.slice(0, 3);
                alert('最多只能选择3个产品进行对比');
            }
        },
        resetComparison(){
            this.selectedProducts = [];
        }
    },
    mounted() {
        var wow = new WOW();
        wow.init();
    }
}
</script>
<style scoped>
#ProductCompare {
    padding: 50px 0;
}

.page-title {
    font-size: 32px;
    color: #333;
    margin-bottom: 20px;
    padding-bottom: 15px;
    border-bottom: 2px solid #1e73be;
}

.page-desc {
    font-size: 16px;
    color: #666;
    margin-bottom: 40px;
}

.product-selection {
    background: #f8f8f8;
    padding: 30px;
    border-radius: 8px;
    margin-bottom: 40px;
    border: 1px solid #e0e0e0;
}

.product-selection h4 {
    margin-bottom: 20px;
    color: #333;
}

.checkbox-group {
    display: flex;
    flex-wrap: wrap;
    gap: 15px;
}

.checkbox-label {
    display: flex;
    align-items: center;
    padding: 10px 20px;
    background: #fff;
    border: 2px solid #ddd;
    border-radius: 5px;
    cursor: pointer;
    transition: all 0.3s ease;
}

.checkbox-label:hover {
    border-color: #1e73be;
}

.checkbox-label input[type="checkbox"]:checked + span {
    color: #1e73be;
}

.checkbox-label input[type="checkbox"] {
    margin-right: 10px;
    transform: scale(1.2);
}

.comparison-title {
    font-size: 24px;
    color: #333;
    margin-bottom: 30px;
}

.comparison-table {
    margin-top: 20px;
    background: #fff;
}

.comparison-table th {
    background: #1e73be;
    color: #fff;
    text-align: center;
    vertical-align: middle;
    padding: 15px;
}

.comparison-table td {
    vertical-align: middle;
    padding: 15px;
}

.feature-header {
    background: #f8f8f8 !important;
    color: #333 !important;
    font-weight: bold;
    width: 150px;
}

.feature-name {
    background: #f8f8f8;
    font-weight: bold;
    color: #333;
}

.product-logo {
    width: 60px;
    height: 30px;
    object-fit: contain;
    margin-bottom: 10px;
}

.price {
    font-size: 20px;
    color: #1e73be;
    font-weight: bold;
}

.feature-list {
    list-style-type: none;
    padding: 0;
    margin: 0;
}

.feature-list li {
    padding: 5px 0;
    color: #666;
}

.feature-list li:before {
    content: "✓ ";
    color: #1e73be;
    font-weight: bold;
}

.no-selection {
    padding: 100px 0;
    color: #999;
    font-size: 18px;
}

.btn-primary {
    background: #1e73be;
    border-color: #1e73be;
    padding: 12px 40px;
    font-size: 16px;
}

.btn-primary:hover {
    background: #155a95;
    border-color: #155a95;
}

@media screen and (max-width: 768px) {
    #ProductCompare {
        padding: 20px 15px;
    }

    .page-title {
        font-size: 24px;
    }

    .checkbox-group {
        flex-direction: column;
    }

    .checkbox-label {
        width: 100%;
        justify-content: center;
    }

    .comparison-table {
        font-size: 12px;
    }

    .comparison-table th,
    .comparison-table td {
        padding: 8px;
    }

    .product-logo {
        width: 40px;
        height: 20px;
    }

    .price {
        font-size: 14px;
    }
}
</style>
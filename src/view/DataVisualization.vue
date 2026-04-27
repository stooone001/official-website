<template>
    <div id="DataVisualization" class="container">
        <div class="row">
            <div class="col-xs-12">
                <h2 class="page-title text-center wow fadeInUp">数据可视化中心</h2>
                <p class="page-desc text-center wow fadeInUp" data-wow-delay="0.2s">实时展示公司业务数据、市场趋势，助力决策分析</p>
            </div>
        </div>

        <div class="row">
            <div class="col-md-3 col-sm-6 col-xs-12 wow fadeInUp" data-wow-delay="0.3s">
                <div class="stat-card sales">
                    <div class="stat-icon">
                        <span class="glyphicon glyphicon-shopping-cart"></span>
                    </div>
                    <div class="stat-info">
                        <h3>{{ salesAmount }}</h3>
                        <p>本月销售额（万元）</p>
                        <div class="stat-trend">
                            <span class="trend-up">↑ 12.5%</span>
                            <span class="trend-desc">较上月</span>
                        </div>
                    </div>
                </div>
            </div>

            <div class="col-md-3 col-sm-6 col-xs-12 wow fadeInUp" data-wow-delay="0.4s">
                <div class="stat-card customers">
                    <div class="stat-icon">
                        <span class="glyphicon glyphicon-user"></span>
                    </div>
                    <div class="stat-info">
                        <h3>{{ customerCount }}</h3>
                        <p>活跃客户数</p>
                        <div class="stat-trend">
                            <span class="trend-up">↑ 8.3%</span>
                            <span class="trend-desc">较上月</span>
                        </div>
                    </div>
                </div>
            </div>

            <div class="col-md-3 col-sm-6 col-xs-12 wow fadeInUp" data-wow-delay="0.5s">
                <div class="stat-card projects">
                    <div class="stat-icon">
                        <span class="glyphicon glyphicon-folder-open"></span>
                    </div>
                    <div class="stat-info">
                        <h3>{{ projectCount }}</h3>
                        <p>进行中项目</p>
                        <div class="stat-trend">
                            <span class="trend-up">↑ 5.2%</span>
                            <span class="trend-desc">较上月</span>
                        </div>
                    </div>
                </div>
            </div>

            <div class="col-md-3 col-sm-6 col-xs-12 wow fadeInUp" data-wow-delay="0.6s">
                <div class="stat-card satisfaction">
                    <div class="stat-icon">
                        <span class="glyphicon glyphicon-thumbs-up"></span>
                    </div>
                    <div class="stat-info">
                        <h3>{{ satisfactionRate }}%</h3>
                        <p>客户满意度</p>
                        <div class="stat-trend">
                            <span class="trend-up">↑ 2.1%</span>
                            <span class="trend-desc">较上月</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div class="row">
            <div class="col-md-8 col-xs-12 wow fadeInUp" data-wow-delay="0.7s">
                <div class="chart-card">
                    <div class="chart-header">
                        <h4>
                            <span class="glyphicon glyphicon-stats"></span>
                            年度销售趋势
                        </h4>
                        <div class="chart-actions">
                            <button 
                                v-for="(period, index) in periodOptions" 
                                :key="index"
                                :class="['btn', 'btn-sm', currentPeriod === period.value ? 'btn-primary' : 'btn-default']"
                                @click="changePeriod(period.value)"
                            >
                                {{ period.label }}
                            </button>
                        </div>
                    </div>
                    <div class="chart-body">
                        <div ref="salesChart" class="chart"></div>
                    </div>
                </div>
            </div>

            <div class="col-md-4 col-xs-12 wow fadeInUp" data-wow-delay="0.8s">
                <div class="chart-card">
                    <div class="chart-header">
                        <h4>
                            <span class="glyphicon glyphicon-pie-chart"></span>
                            产品销售占比
                        </h4>
                    </div>
                    <div class="chart-body">
                        <div ref="pieChart" class="chart"></div>
                    </div>
                </div>
            </div>
        </div>

        <div class="row">
            <div class="col-md-6 col-xs-12 wow fadeInUp" data-wow-delay="0.9s">
                <div class="chart-card">
                    <div class="chart-header">
                        <h4>
                            <span class="glyphicon glyphicon-bar-chart"></span>
                            各部门业绩对比
                        </h4>
                    </div>
                    <div class="chart-body">
                        <div ref="barChart" class="chart"></div>
                    </div>
                </div>
            </div>

            <div class="col-md-6 col-xs-12 wow fadeInUp" data-wow-delay="1.0s">
                <div class="chart-card">
                    <div class="chart-header">
                        <h4>
                            <span class="glyphicon glyphicon-signal"></span>
                            市场趋势雷达图
                        </h4>
                    </div>
                    <div class="chart-body">
                        <div ref="radarChart" class="chart"></div>
                    </div>
                </div>
            </div>
        </div>

        <div class="row">
            <div class="col-xs-12 wow fadeInUp" data-wow-delay="1.1s">
                <div class="chart-card">
                    <div class="chart-header">
                        <h4>
                            <span class="glyphicon glyphicon-area-chart"></span>
                            客户增长与订单量趋势
                        </h4>
                    </div>
                    <div class="chart-body">
                        <div ref="lineAreaChart" class="chart"></div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
<script>
import { WOW } from "wowjs";
import * as echarts from 'echarts';

export default {
    name: 'DataVisualization',
    data(){
        return{
            salesAmount: '1,280',
            customerCount: '3,456',
            projectCount: '89',
            satisfactionRate: 96.8,
            currentPeriod: 'year',
            periodOptions: [
                { label: '年', value: 'year' },
                { label: '季', value: 'quarter' },
                { label: '月', value: 'month' }
            ],
            monthlySalesData: [820, 932, 901, 934, 1290, 1330, 1320, 1450, 1380, 1520, 1600, 1680],
            quarterlySalesData: [3500, 4200, 4800, 5600],
            yearlySalesData: [12000, 15000, 18000, 22000, 28000]
        }
    },
    methods: {
        initCharts(){
            this.initSalesChart();
            this.initPieChart();
            this.initBarChart();
            this.initRadarChart();
            this.initLineAreaChart();
        },
        initSalesChart(){
            const chart = echarts.init(this.$refs.salesChart);
            let xAxisData, seriesData;
            
            if(this.currentPeriod === 'year'){
                xAxisData = ['2022年', '2023年', '2024年', '2025年', '2026年'];
                seriesData = this.yearlySalesData;
            } else if(this.currentPeriod === 'quarter'){
                xAxisData = ['Q1', 'Q2', 'Q3', 'Q4'];
                seriesData = this.quarterlySalesData;
            } else {
                xAxisData = ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'];
                seriesData = this.monthlySalesData;
            }

            const option = {
                tooltip: {
                    trigger: 'axis',
                    formatter: '{b}<br/>销售额: {c}万元'
                },
                grid: {
                    left: '3%',
                    right: '4%',
                    bottom: '3%',
                    containLabel: true
                },
                xAxis: {
                    type: 'category',
                    boundaryGap: false,
                    data: xAxisData,
                    axisLine: {
                        lineStyle: {
                            color: '#ccc'
                        }
                    }
                },
                yAxis: {
                    type: 'value',
                    name: '万元',
                    axisLine: {
                        lineStyle: {
                            color: '#ccc'
                        }
                    },
                    splitLine: {
                        lineStyle: {
                            color: '#f0f0f0'
                        }
                    }
                },
                series: [{
                    name: '销售额',
                    type: 'line',
                    smooth: true,
                    symbol: 'circle',
                    symbolSize: 8,
                    sampling: 'average',
                    itemStyle: {
                        color: '#1e73be'
                    },
                    areaStyle: {
                        color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                            {
                                offset: 0,
                                color: 'rgba(30, 115, 190, 0.5)'
                            },
                            {
                                offset: 1,
                                color: 'rgba(30, 115, 190, 0.05)'
                            }
                        ])
                    },
                    data: seriesData
                }]
            };

            chart.setOption(option);
            window.addEventListener('resize', () => chart.resize());
        },
        initPieChart(){
            const chart = echarts.init(this.$refs.pieChart);
            
            const option = {
                tooltip: {
                    trigger: 'item',
                    formatter: '{b}: {c}万元 ({d}%)'
                },
                legend: {
                    orient: 'vertical',
                    left: 'left',
                    textStyle: {
                        fontSize: 12,
                        color: '#666'
                    }
                },
                series: [
                    {
                        name: '产品销售',
                        type: 'pie',
                        radius: ['40%', '70%'],
                        avoidLabelOverlap: false,
                        itemStyle: {
                            borderRadius: 10,
                            borderColor: '#fff',
                            borderWidth: 2
                        },
                        label: {
                            show: false,
                            position: 'center'
                        },
                        emphasis: {
                            label: {
                                show: true,
                                fontSize: 16,
                                fontWeight: 'bold'
                            }
                        },
                        labelLine: {
                            show: false
                        },
                        data: [
                            { value: 350, name: '智能小镇管理系统', itemStyle: { color: '#1e73be' } },
                            { value: 420, name: '大数据管理系统', itemStyle: { color: '#2ecc71' } },
                            { value: 280, name: '企业ERP系统', itemStyle: { color: '#e67e22' } },
                            { value: 230, name: '客户关系管理系统', itemStyle: { color: '#9b59b6' } }
                        ]
                    }
                ]
            };

            chart.setOption(option);
            window.addEventListener('resize', () => chart.resize());
        },
        initBarChart(){
            const chart = echarts.init(this.$refs.barChart);
            
            const option = {
                tooltip: {
                    trigger: 'axis',
                    axisPointer: {
                        type: 'shadow'
                    }
                },
                legend: {
                    data: ['Q1', 'Q2', 'Q3', 'Q4'],
                    textStyle: {
                        color: '#666'
                    },
                    top: 10
                },
                grid: {
                    left: '3%',
                    right: '4%',
                    bottom: '3%',
                    top: 50,
                    containLabel: true
                },
                xAxis: {
                    type: 'category',
                    data: ['销售部', '技术部', '市场部', '客服部', '产品部'],
                    axisLine: {
                        lineStyle: {
                            color: '#ccc'
                        }
                    }
                },
                yAxis: {
                    type: 'value',
                    name: '万元',
                    axisLine: {
                        lineStyle: {
                            color: '#ccc'
                        }
                    },
                    splitLine: {
                        lineStyle: {
                            color: '#f0f0f0'
                        }
                    }
                },
                series: [
                    {
                        name: 'Q1',
                        type: 'bar',
                        data: [320, 280, 200, 150, 180],
                        itemStyle: { color: '#1e73be' }
                    },
                    {
                        name: 'Q2',
                        type: 'bar',
                        data: [380, 320, 250, 180, 220],
                        itemStyle: { color: '#2ecc71' }
                    },
                    {
                        name: 'Q3',
                        type: 'bar',
                        data: [420, 360, 280, 200, 250],
                        itemStyle: { color: '#e67e22' }
                    },
                    {
                        name: 'Q4',
                        type: 'bar',
                        data: [480, 400, 320, 250, 280],
                        itemStyle: { color: '#9b59b6' }
                    }
                ]
            };

            chart.setOption(option);
            window.addEventListener('resize', () => chart.resize());
        },
        initRadarChart(){
            const chart = echarts.init(this.$refs.radarChart);
            
            const option = {
                tooltip: {},
                legend: {
                    data: ['本公司', '行业平均', '竞争对手A'],
                    textStyle: {
                        color: '#666'
                    }
                },
                radar: {
                    indicator: [
                        { name: '技术实力', max: 100 },
                        { name: '市场份额', max: 100 },
                        { name: '客户满意度', max: 100 },
                        { name: '创新能力', max: 100 },
                        { name: '服务质量', max: 100 }
                    ],
                    splitArea: {
                        areaStyle: {
                            color: ['rgba(30, 115, 190, 0.05)', 'rgba(30, 115, 190, 0.1)'],
                            shadowColor: 'rgba(0, 0, 0, 0.1)',
                            shadowBlur: 10
                        }
                    },
                    axisLine: {
                        lineStyle: {
                            color: '#e0e0e0'
                        }
                    },
                    splitLine: {
                        lineStyle: {
                            color: '#e0e0e0'
                        }
                    }
                },
                series: [{
                    name: '市场趋势',
                    type: 'radar',
                    data: [
                        {
                            value: [95, 75, 96, 90, 92],
                            name: '本公司',
                            lineStyle: { color: '#1e73be' },
                            areaStyle: { color: 'rgba(30, 115, 190, 0.3)' }
                        },
                        {
                            value: [70, 65, 80, 68, 75],
                            name: '行业平均',
                            lineStyle: { color: '#95a5a6' },
                            areaStyle: { color: 'rgba(149, 165, 166, 0.3)' }
                        },
                        {
                            value: [85, 70, 85, 75, 80],
                            name: '竞争对手A',
                            lineStyle: { color: '#e74c3c' },
                            areaStyle: { color: 'rgba(231, 76, 60, 0.3)' }
                        }
                    ]
                }]
            };

            chart.setOption(option);
            window.addEventListener('resize', () => chart.resize());
        },
        initLineAreaChart(){
            const chart = echarts.init(this.$refs.lineAreaChart);
            
            const option = {
                tooltip: {
                    trigger: 'axis'
                },
                legend: {
                    data: ['新增客户数', '订单量'],
                    textStyle: {
                        color: '#666'
                    },
                    top: 10
                },
                grid: {
                    left: '3%',
                    right: '4%',
                    bottom: '3%',
                    top: 50,
                    containLabel: true
                },
                xAxis: {
                    type: 'category',
                    boundaryGap: false,
                    data: ['1月', '2月', '3月', '4月', '5月', '6月', '7月', '8月', '9月', '10月', '11月', '12月'],
                    axisLine: {
                        lineStyle: {
                            color: '#ccc'
                        }
                    }
                },
                yAxis: {
                    type: 'value',
                    axisLine: {
                        lineStyle: {
                            color: '#ccc'
                        }
                    },
                    splitLine: {
                        lineStyle: {
                            color: '#f0f0f0'
                        }
                    }
                },
                series: [
                    {
                        name: '新增客户数',
                        type: 'line',
                        stack: 'Total',
                        smooth: true,
                        areaStyle: {
                            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                                { offset: 0, color: 'rgba(30, 115, 190, 0.6)' },
                                { offset: 1, color: 'rgba(30, 115, 190, 0.1)' }
                            ])
                        },
                        lineStyle: { color: '#1e73be', width: 3 },
                        data: [120, 132, 101, 134, 90, 230, 210, 250, 230, 280, 300, 320]
                    },
                    {
                        name: '订单量',
                        type: 'line',
                        stack: 'Total',
                        smooth: true,
                        areaStyle: {
                            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                                { offset: 0, color: 'rgba(46, 204, 113, 0.6)' },
                                { offset: 1, color: 'rgba(46, 204, 113, 0.1)' }
                            ])
                        },
                        lineStyle: { color: '#2ecc71', width: 3 },
                        data: [220, 182, 191, 234, 290, 330, 310, 350, 380, 420, 450, 480]
                    }
                ]
            };

            chart.setOption(option);
            window.addEventListener('resize', () => chart.resize());
        },
        changePeriod(period){
            this.currentPeriod = period;
            this.$nextTick(() => {
                this.initSalesChart();
            });
        }
    },
    mounted() {
        var wow = new WOW();
        wow.init();
        
        this.$nextTick(() => {
            this.initCharts();
        });
    }
}
</script>
<style scoped>
#DataVisualization {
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

.stat-card {
    background: #fff;
    border-radius: 8px;
    padding: 20px;
    margin-bottom: 20px;
    box-shadow: 0 2px 10px rgba(0,0,0,0.05);
    display: flex;
    align-items: center;
    transition: all 0.3s ease;
}

.stat-card:hover {
    transform: translateY(-5px);
    box-shadow: 0 5px 20px rgba(0,0,0,0.1);
}

.stat-card.sales {
    border-left: 4px solid #1e73be;
}

.stat-card.customers {
    border-left: 4px solid #2ecc71;
}

.stat-card.projects {
    border-left: 4px solid #e67e22;
}

.stat-card.satisfaction {
    border-left: 4px solid #9b59b6;
}

.stat-icon {
    width: 60px;
    height: 60px;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    margin-right: 20px;
}

.stat-card.sales .stat-icon {
    background: rgba(30, 115, 190, 0.1);
    color: #1e73be;
}

.stat-card.customers .stat-icon {
    background: rgba(46, 204, 113, 0.1);
    color: #2ecc71;
}

.stat-card.projects .stat-icon {
    background: rgba(230, 126, 34, 0.1);
    color: #e67e22;
}

.stat-card.satisfaction .stat-icon {
    background: rgba(155, 89, 182, 0.1);
    color: #9b59b6;
}

.stat-icon .glyphicon {
    font-size: 24px;
}

.stat-info {
    flex: 1;
}

.stat-info h3 {
    margin: 0 0 5px 0;
    font-size: 28px;
    font-weight: bold;
    color: #333;
}

.stat-info p {
    margin: 0 0 8px 0;
    font-size: 14px;
    color: #666;
}

.stat-trend {
    display: flex;
    align-items: center;
    gap: 8px;
}

.trend-up {
    color: #2ecc71;
    font-weight: bold;
}

.trend-desc {
    font-size: 12px;
    color: #999;
}

.chart-card {
    background: #fff;
    border-radius: 8px;
    margin-bottom: 20px;
    box-shadow: 0 2px 10px rgba(0,0,0,0.05);
    overflow: hidden;
}

.chart-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 15px 20px;
    border-bottom: 1px solid #f0f0f0;
}

.chart-header h4 {
    margin: 0;
    font-size: 16px;
    color: #333;
}

.chart-header .glyphicon {
    margin-right: 8px;
    color: #1e73be;
}

.chart-actions {
    display: flex;
    gap: 5px;
}

.chart-actions .btn {
    padding: 4px 12px;
    font-size: 12px;
}

.btn-primary {
    background: #1e73be;
    border-color: #1e73be;
}

.btn-primary:hover {
    background: #155a95;
    border-color: #155a95;
}

.chart-body {
    padding: 20px;
}

.chart {
    width: 100%;
    height: 350px;
}

@media screen and (max-width: 768px) {
    #DataVisualization {
        padding: 20px 15px;
    }

    .page-title {
        font-size: 24px;
    }

    .stat-card {
        padding: 15px;
    }

    .stat-icon {
        width: 50px;
        height: 50px;
    }

    .stat-icon .glyphicon {
        font-size: 20px;
    }

    .stat-info h3 {
        font-size: 22px;
    }

    .chart-header {
        flex-direction: column;
        align-items: flex-start;
        gap: 10px;
    }

    .chart {
        height: 250px;
    }
}
</style>
<template>
    <div id="EventCalendar" class="container">
        <div class="row">
            <div class="col-xs-12">
                <h2 class="page-title text-center wow fadeInUp">公司事件日历</h2>
                <p class="page-desc text-center wow fadeInUp" data-wow-delay="0.2s">了解公司重要事件、活动和会议安排</p>
            </div>
        </div>

        <div class="row calendar-wrapper">
            <div class="col-md-8 col-xs-12 wow fadeInUp" data-wow-delay="0.4s">
                <div class="calendar-container">
                    <div class="calendar-header">
                        <button class="calendar-nav" @click="prevMonth">
                            <span class="glyphicon glyphicon-chevron-left"></span>
                        </button>
                        <h3>{{ currentYear }}年 {{ currentMonth + 1 }}月</h3>
                        <button class="calendar-nav" @click="nextMonth">
                            <span class="glyphicon glyphicon-chevron-right"></span>
                        </button>
                    </div>

                    <div class="calendar-weekdays">
                        <div v-for="(day, index) in weekdays" :key="index" class="weekday">
                            {{ day }}
                        </div>
                    </div>

                    <div class="calendar-days">
                        <div 
                            v-for="(day, index) in calendarDays" 
                            :key="index" 
                            class="day-cell"
                            :class="{
                                'other-month': day.isOtherMonth,
                                'today': day.isToday,
                                'has-event': day.events.length > 0,
                                'selected': selectedDate === day.dateString
                            }"
                            @click="selectDate(day)"
                        >
                            <span class="day-number">{{ day.day }}</span>
                            <div v-if="day.events.length > 0" class="event-indicators">
                                <span 
                                    v-for="(event, eIndex) in day.events.slice(0, 2)" 
                                    :key="eIndex" 
                                    class="event-dot"
                                    :class="event.type"
                                    :title="event.title"
                                ></span>
                                <span v-if="day.events.length > 2" class="event-more">+{{ day.events.length - 2 }}</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="legend">
                    <div class="legend-item">
                        <span class="event-dot meeting"></span>
                        <span>会议</span>
                    </div>
                    <div class="legend-item">
                        <span class="event-dot activity"></span>
                        <span>活动</span>
                    </div>
                    <div class="legend-item">
                        <span class="event-dot important"></span>
                        <span>重要事件</span>
                    </div>
                    <div class="legend-item">
                        <span class="event-dot training"></span>
                        <span>培训</span>
                    </div>
                </div>
            </div>

            <div class="col-md-4 col-xs-12 wow fadeInUp" data-wow-delay="0.6s">
                <div class="events-panel">
                    <div class="panel-header">
                        <h4>
                            <span class="glyphicon glyphicon-calendar"></span>
                            {{ selectedDate ? formatDate(selectedDate) + ' 事件' : '今日事件' }}
                        </h4>
                    </div>

                    <div class="panel-body">
                        <div v-if="selectedEvents.length > 0" class="events-list">
                            <div 
                                v-for="(event, index) in selectedEvents" 
                                :key="index" 
                                class="event-item"
                                :class="event.type"
                            >
                                <div class="event-type-badge">
                                    <span class="event-dot" :class="event.type"></span>
                                    <span class="type-name">{{ getEventTypeName(event.type) }}</span>
                                </div>
                                <h5 class="event-title">{{ event.title }}</h5>
                                <p class="event-time">
                                    <span class="glyphicon glyphicon-time"></span>
                                    {{ event.time }}
                                </p>
                                <p class="event-location" v-if="event.location">
                                    <span class="glyphicon glyphicon-map-marker"></span>
                                    {{ event.location }}
                                </p>
                                <p class="event-desc">{{ event.description }}</p>
                            </div>
                        </div>
                        <div v-else class="no-events">
                            <p>
                                <span class="glyphicon glyphicon-ok-circle"></span>
                                <br>
                                {{ selectedDate ? '该日期暂无事件安排' : '今日暂无事件安排' }}
                            </p>
                        </div>
                    </div>
                </div>

                <div class="upcoming-events">
                    <div class="panel-header">
                        <h4>
                            <span class="glyphicon glyphicon-bell"></span>
                            即将到来的事件
                        </h4>
                    </div>
                    <div class="panel-body">
                        <div v-for="(event, index) in upcomingEvents" :key="index" class="upcoming-item">
                            <div class="upcoming-date">
                                <span class="month">{{ getMonthName(event.date) }}</span>
                                <span class="day">{{ getDay(event.date) }}</span>
                            </div>
                            <div class="upcoming-info">
                                <h5>{{ event.title }}</h5>
                                <p>{{ event.time }} | {{ event.location }}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
<script>
import { WOW } from "wowjs";
export default {
    name: 'EventCalendar',
    data(){
        return{
            currentYear: new Date().getFullYear(),
            currentMonth: new Date().getMonth(),
            selectedDate: null,
            weekdays: ['日', '一', '二', '三', '四', '五', '六'],
            events: [
                {
                    id: 1,
                    title: '2026年Q2季度总结会议',
                    date: '2026-04-28',
                    time: '14:00 - 16:00',
                    location: '三楼大会议室',
                    description: '总结Q2季度工作成果，规划Q3季度工作目标，各部门负责人参加。',
                    type: 'meeting'
                },
                {
                    id: 2,
                    title: '新产品发布会',
                    date: '2026-04-30',
                    time: '10:00 - 12:00',
                    location: '公司一楼展厅',
                    description: '发布新一代智能管理系统，邀请重要客户和合作伙伴参加。',
                    type: 'activity'
                },
                {
                    id: 3,
                    title: '公司成立十周年庆典',
                    date: '2026-05-01',
                    time: '18:00 - 21:00',
                    location: 'XX大酒店宴会厅',
                    description: '庆祝公司成立十周年，回顾发展历程，展望未来。全体员工参加。',
                    type: 'important'
                },
                {
                    id: 4,
                    title: '新员工入职培训',
                    date: '2026-05-05',
                    time: '09:00 - 17:00',
                    location: '四楼培训室',
                    description: '为新入职员工提供公司文化、规章制度、安全知识等培训。',
                    type: 'training'
                },
                {
                    id: 5,
                    title: '客户答谢晚宴',
                    date: '2026-05-10',
                    time: '18:30 - 20:30',
                    location: 'XX会所',
                    description: '感谢重要客户长期以来的支持与合作。',
                    type: 'activity'
                },
                {
                    id: 6,
                    title: '技术架构评审会议',
                    date: '2026-05-12',
                    time: '14:00 - 16:00',
                    location: '三楼会议室A',
                    description: '评审新一代产品技术架构方案，技术团队核心成员参加。',
                    type: 'meeting'
                },
                {
                    id: 7,
                    title: '年度体检',
                    date: '2026-05-15',
                    time: '08:00 - 11:00',
                    location: 'XX体检中心',
                    description: '公司组织年度员工健康体检，请提前预约时间段。',
                    type: 'important'
                },
                {
                    id: 8,
                    title: 'Vue3前端技术培训',
                    date: '2026-05-18',
                    time: '14:00 - 17:00',
                    location: '四楼培训室',
                    description: 'Vue3 Composition API、TypeScript、Pinia等新技术培训。',
                    type: 'training'
                },
                {
                    id: 9,
                    title: '供应商洽谈会',
                    date: '2026-05-20',
                    time: '10:00 - 12:00',
                    location: '三楼贵宾室',
                    description: '与主要供应商洽谈年度合作计划和价格条款。',
                    type: 'meeting'
                },
                {
                    id: 10,
                    title: '公司团建活动',
                    date: '2026-05-25',
                    time: '全天',
                    location: 'XX户外拓展基地',
                    description: '增强团队凝聚力，提升团队协作能力。全体员工参加。',
                    type: 'activity'
                }
            ]
        }
    },
    computed: {
        calendarDays(){
            const days = [];
            const firstDay = new Date(this.currentYear, this.currentMonth, 1);
            const lastDay = new Date(this.currentYear, this.currentMonth + 1, 0);
            const prevMonthLastDay = new Date(this.currentYear, this.currentMonth, 0);
            
            const startDayOfWeek = firstDay.getDay();
            const daysInCurrentMonth = lastDay.getDate();
            const daysInPrevMonth = prevMonthLastDay.getDate();
            
            for(let i = startDayOfWeek - 1; i >= 0; i--){
                const day = daysInPrevMonth - i;
                const dateString = this.formatDateString(this.currentYear, this.currentMonth - 1, day);
                days.push({
                    day: day,
                    dateString: dateString,
                    isOtherMonth: true,
                    isToday: false,
                    events: this.getEventsForDate(dateString)
                });
            }
            
            const today = new Date();
            for(let i = 1; i <= daysInCurrentMonth; i++){
                const dateString = this.formatDateString(this.currentYear, this.currentMonth, i);
                const isToday = today.getFullYear() === this.currentYear && 
                               today.getMonth() === this.currentMonth && 
                               today.getDate() === i;
                days.push({
                    day: i,
                    dateString: dateString,
                    isOtherMonth: false,
                    isToday: isToday,
                    events: this.getEventsForDate(dateString)
                });
            }
            
            const remainingDays = 42 - days.length;
            for(let i = 1; i <= remainingDays; i++){
                const dateString = this.formatDateString(this.currentYear, this.currentMonth + 1, i);
                days.push({
                    day: i,
                    dateString: dateString,
                    isOtherMonth: true,
                    isToday: false,
                    events: this.getEventsForDate(dateString)
                });
            }
            
            return days;
        },
        selectedEvents(){
            if(this.selectedDate){
                return this.getEventsForDate(this.selectedDate);
            }
            const today = new Date();
            const todayString = this.formatDateString(today.getFullYear(), today.getMonth(), today.getDate());
            return this.getEventsForDate(todayString);
        },
        upcomingEvents(){
            const today = new Date();
            today.setHours(0, 0, 0, 0);
            
            return this.events
                .filter(event => {
                    const eventDate = new Date(event.date);
                    eventDate.setHours(0, 0, 0, 0);
                    return eventDate >= today;
                })
                .sort((a, b) => new Date(a.date) - new Date(b.date))
                .slice(0, 5);
        }
    },
    methods: {
        formatDateString(year, month, day){
            month = month < 0 ? 11 : month > 11 ? 0 : month;
            const m = (month + 1).toString().padStart(2, '0');
            const d = day.toString().padStart(2, '0');
            return `${year}-${m}-${d}`;
        },
        getEventsForDate(dateString){
            return this.events.filter(event => event.date === dateString);
        },
        selectDate(day){
            if(!day.isOtherMonth){
                this.selectedDate = day.dateString;
            }
        },
        prevMonth(){
            this.currentMonth--;
            if(this.currentMonth < 0){
                this.currentMonth = 11;
                this.currentYear--;
            }
        },
        nextMonth(){
            this.currentMonth++;
            if(this.currentMonth > 11){
                this.currentMonth = 0;
                this.currentYear++;
            }
        },
        formatDate(dateString){
            const date = new Date(dateString);
            return `${date.getFullYear()}年${date.getMonth() + 1}月${date.getDate()}日`;
        },
        getEventTypeName(type){
            const typeMap = {
                'meeting': '会议',
                'activity': '活动',
                'important': '重要事件',
                'training': '培训'
            };
            return typeMap[type] || '其他';
        },
        getMonthName(dateString){
            const months = ['一月', '二月', '三月', '四月', '五月', '六月', 
                           '七月', '八月', '九月', '十月', '十一月', '十二月'];
            const date = new Date(dateString);
            return months[date.getMonth()];
        },
        getDay(dateString){
            const date = new Date(dateString);
            return date.getDate();
        }
    },
    mounted() {
        var wow = new WOW();
        wow.init();
    }
}
</script>
<style scoped>
#EventCalendar {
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

.calendar-wrapper {
    display: flex;
    flex-wrap: wrap;
}

.calendar-container {
    background: #fff;
    border: 1px solid #e0e0e0;
    border-radius: 8px;
    overflow: hidden;
    box-shadow: 0 2px 10px rgba(0,0,0,0.05);
}

.calendar-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 20px;
    background: #1e73be;
    color: #fff;
}

.calendar-header h3 {
    margin: 0;
    font-size: 20px;
}

.calendar-nav {
    background: transparent;
    border: 1px solid rgba(255,255,255,0.3);
    color: #fff;
    width: 36px;
    height: 36px;
    border-radius: 50%;
    cursor: pointer;
    transition: all 0.3s ease;
    display: flex;
    align-items: center;
    justify-content: center;
}

.calendar-nav:hover {
    background: rgba(255,255,255,0.2);
}

.calendar-weekdays {
    display: flex;
    background: #f8f8f8;
    border-bottom: 1px solid #e0e0e0;
}

.weekday {
    flex: 1;
    text-align: center;
    padding: 12px;
    font-weight: bold;
    color: #666;
    font-size: 14px;
}

.calendar-days {
    display: flex;
    flex-wrap: wrap;
}

.day-cell {
    width: 14.285%;
    min-height: 80px;
    padding: 8px;
    border: 1px solid #f0f0f0;
    cursor: pointer;
    transition: all 0.3s ease;
    position: relative;
}

.day-cell:hover {
    background: #f5f9ff;
}

.day-cell.other-month {
    background: #fafafa;
    color: #ccc;
}

.day-cell.today {
    background: #e8f4ff;
}

.day-cell.today .day-number {
    background: #1e73be;
    color: #fff;
    width: 28px;
    height: 28px;
    border-radius: 50%;
    display: inline-flex;
    align-items: center;
    justify-content: center;
}

.day-cell.selected {
    background: #d4e8ff;
    border-color: #1e73be;
}

.day-number {
    font-size: 14px;
    color: #333;
}

.day-cell.other-month .day-number {
    color: #ccc;
}

.event-indicators {
    margin-top: 5px;
}

.event-dot {
    display: inline-block;
    width: 8px;
    height: 8px;
    border-radius: 50%;
    margin-right: 3px;
}

.event-dot.meeting {
    background: #3498db;
}

.event-dot.activity {
    background: #27ae60;
}

.event-dot.important {
    background: #e74c3c;
}

.event-dot.training {
    background: #f39c12;
}

.event-more {
    font-size: 12px;
    color: #666;
    margin-left: 3px;
}

.legend {
    display: flex;
    justify-content: center;
    margin-top: 20px;
    flex-wrap: wrap;
    gap: 20px;
}

.legend-item {
    display: flex;
    align-items: center;
    font-size: 14px;
    color: #666;
}

.legend-item span {
    margin-right: 5px;
}

.events-panel, .upcoming-events {
    background: #fff;
    border: 1px solid #e0e0e0;
    border-radius: 8px;
    overflow: hidden;
    margin-bottom: 20px;
    box-shadow: 0 2px 10px rgba(0,0,0,0.05);
}

.panel-header {
    background: #f8f8f8;
    padding: 15px 20px;
    border-bottom: 1px solid #e0e0e0;
}

.panel-header h4 {
    margin: 0;
    font-size: 16px;
    color: #333;
}

.panel-header .glyphicon {
    margin-right: 8px;
    color: #1e73be;
}

.panel-body {
    padding: 15px;
}

.events-list {
    max-height: 350px;
    overflow-y: auto;
}

.event-item {
    padding: 15px;
    border-left: 4px solid;
    background: #fafafa;
    margin-bottom: 15px;
    border-radius: 0 4px 4px 0;
}

.event-item:last-child {
    margin-bottom: 0;
}

.event-item.meeting {
    border-left-color: #3498db;
}

.event-item.activity {
    border-left-color: #27ae60;
}

.event-item.important {
    border-left-color: #e74c3c;
}

.event-item.training {
    border-left-color: #f39c12;
}

.event-type-badge {
    display: flex;
    align-items: center;
    margin-bottom: 10px;
}

.type-name {
    font-size: 12px;
    color: #666;
    margin-left: 5px;
}

.event-title {
    font-size: 16px;
    font-weight: bold;
    color: #333;
    margin: 0 0 8px 0;
}

.event-time, .event-location {
    font-size: 13px;
    color: #666;
    margin: 5px 0;
}

.event-time .glyphicon, .event-location .glyphicon {
    margin-right: 5px;
    color: #1e73be;
}

.event-desc {
    font-size: 13px;
    color: #888;
    margin-top: 10px;
    line-height: 1.5;
}

.no-events {
    text-align: center;
    padding: 40px 20px;
    color: #999;
}

.no-events .glyphicon {
    font-size: 48px;
    color: #ccc;
    margin-bottom: 15px;
}

.upcoming-item {
    display: flex;
    padding: 12px 0;
    border-bottom: 1px solid #f0f0f0;
}

.upcoming-item:last-child {
    border-bottom: none;
}

.upcoming-date {
    width: 60px;
    text-align: center;
    background: #1e73be;
    color: #fff;
    border-radius: 4px;
    padding: 8px;
    margin-right: 15px;
}

.upcoming-date .month {
    display: block;
    font-size: 11px;
    opacity: 0.8;
}

.upcoming-date .day {
    display: block;
    font-size: 20px;
    font-weight: bold;
}

.upcoming-info {
    flex: 1;
}

.upcoming-info h5 {
    margin: 0 0 5px 0;
    font-size: 14px;
    color: #333;
}

.upcoming-info p {
    margin: 0;
    font-size: 12px;
    color: #888;
}

@media screen and (max-width: 991px) {
    .events-panel, .upcoming-events {
        margin-top: 30px;
    }
}

@media screen and (max-width: 768px) {
    #EventCalendar {
        padding: 20px 15px;
    }

    .page-title {
        font-size: 24px;
    }

    .calendar-header h3 {
        font-size: 16px;
    }

    .day-cell {
        min-height: 50px;
        padding: 5px;
    }

    .day-number {
        font-size: 12px;
    }

    .day-cell.today .day-number {
        width: 22px;
        height: 22px;
    }

    .event-indicators {
        display: none;
    }

    .legend {
        gap: 10px;
    }

    .legend-item {
        font-size: 12px;
    }
}
</style>
/**
 * 图表1：中国剪纸国家级非遗项目地域分布图
 * 形式：ECharts 中国地图 + 省份排名柱状图
 *
 * 使用前确认：
 * 1. index.html 中已先引入 ./libs/echarts.min.js
 * 2. index.html 中已先引入 ./libs/china.js
 * 3. 页面中存在 #paperCutMap 和 #paperCutRank 两个容器
 */

(function () {
  // 1. 项目数据：根据《中国剪纸国家级非遗项目数据表_清洗版》省份汇总整理
  const paperCutRegionData = [
    {
      province: "辽宁省",
      name: "辽宁",
      value: 5,
      projects: ["医巫闾山满族剪纸", "庄河剪纸", "岫岩满族剪纸", "新宾满族剪纸", "建平剪纸"]
    },
    {
      province: "山东省",
      name: "山东",
      value: 4,
      projects: ["烟台剪纸", "高密剪纸", "莒县过门笺", "滨州民间剪纸"]
    },
    {
      province: "山西省",
      name: "山西",
      value: 4,
      projects: ["中阳剪纸", "广灵染色剪纸", "静乐剪纸", "太原剪纸"]
    },
    {
      province: "江苏省",
      name: "江苏",
      value: 4,
      projects: ["扬州剪纸", "南京剪纸", "徐州剪纸", "金坛刻纸"]
    },
    {
      province: "福建省",
      name: "福建",
      value: 4,
      projects: ["泉州（李尧宝）刻纸", "漳浦剪纸", "柘荣剪纸", "浦城剪纸"]
    },
    {
      province: "广东省",
      name: "广东",
      value: 3,
      projects: ["广东剪纸（汕头）", "广东剪纸（佛山）", "广东剪纸（潮州）"]
    },
    {
      province: "河南省",
      name: "河南",
      value: 3,
      projects: ["辉县剪纸", "卢氏剪纸", "灵宝剪纸"]
    },
    {
      province: "浙江省",
      name: "浙江",
      value: 3,
      projects: ["乐清细纹刻纸", "浦江剪纸", "桐庐剪纸"]
    },
    {
      province: "湖北省",
      name: "湖北",
      value: 3,
      projects: ["鄂州雕花剪纸", "孝感雕花剪纸", "仙桃雕花剪纸"]
    },
    {
      province: "甘肃省",
      name: "甘肃",
      value: 3,
      projects: ["庆阳剪纸", "会宁剪纸", "定西剪纸"]
    },
    {
      province: "陕西省",
      name: "陕西",
      value: 3,
      projects: ["安塞剪纸", "旬邑彩贴剪纸", "延川剪纸"]
    },
    {
      province: "内蒙古自治区",
      name: "内蒙古",
      value: 2,
      projects: ["和林格尔剪纸", "包头剪纸"]
    },
    {
      province: "江西省",
      name: "江西",
      value: 2,
      projects: ["瑞昌剪纸", "新干剪纸"]
    },
    {
      province: "河北省",
      name: "河北",
      value: 2,
      projects: ["蔚县剪纸", "丰宁满族剪纸"]
    },
    {
      province: "湖南省",
      name: "湖南",
      value: 2,
      projects: ["踏虎凿花", "梅山剪纸"]
    },
    {
      province: "贵州省",
      name: "贵州",
      value: 2,
      projects: ["苗族剪纸", "水族剪纸"]
    },
    {
      province: "黑龙江省",
      name: "黑龙江",
      value: 2,
      projects: ["方正剪纸", "海伦剪纸"]
    },
    {
      province: "上海市",
      name: "上海",
      value: 1,
      projects: ["上海剪纸"]
    },
    {
      province: "云南省",
      name: "云南",
      value: 1,
      projects: ["傣族剪纸"]
    },
    {
      province: "吉林省",
      name: "吉林",
      value: 1,
      projects: ["长白山满族剪纸"]
    },
    {
      province: "宁夏回族自治区",
      name: "宁夏",
      value: 1,
      projects: ["回族剪纸"]
    },
    {
      province: "安徽省",
      name: "安徽",
      value: 1,
      projects: ["阜阳剪纸"]
    }
  ];

  const mapContainer = document.getElementById("paperCutMap");
  const rankContainer = document.getElementById("paperCutRank");

  if (!mapContainer || !rankContainer) {
    console.error("缺少图表容器：#paperCutMap 或 #paperCutRank");
    return;
  }

  if (typeof echarts === "undefined") {
    console.error("ECharts 未成功加载，请检查 ./libs/echarts.min.js 路径。");
    return;
  }

  const mapChart = echarts.init(mapContainer);
  const rankChart = echarts.init(rankContainer);

  const detailMap = {};
  paperCutRegionData.forEach((item) => {
    detailMap[item.name] = item;
  });

  const mapData = paperCutRegionData.map((item) => ({
    name: item.name,
    value: item.value
  }));

  const sortedData = [...paperCutRegionData].sort((a, b) => {
    if (b.value !== a.value) return b.value - a.value;
    return a.name.localeCompare(b.name, "zh-CN");
  });

  const rankNames = sortedData.map((item) => item.name);
  const rankValues = sortedData.map((item) => item.value);

  const mapOption = {
    backgroundColor: "transparent",
    tooltip: {
      trigger: "item",
      confine: true,
      backgroundColor: "rgba(255, 253, 249, 0.96)",
      borderColor: "#d7b57a",
      borderWidth: 1,
      padding: [10, 12],
      textStyle: {
        color: "#2f2a27",
        fontSize: 13
      },
      formatter: function (params) {
        const info = detailMap[params.name];
        if (!info) {
          return `
            <div style="line-height:1.8;">
              <strong>${params.name}</strong><br/>
              剪纸项目数量：0 项
            </div>
          `;
        }

        return `
          <div style="max-width:280px;line-height:1.8;">
            <strong style="color:#8c1f28;font-size:15px;">${info.province}</strong><br/>
            剪纸项目数量：<strong>${info.value}</strong> 项<br/>
            代表项目：${info.projects.join("、")}
          </div>
        `;
      }
    },
    visualMap: {
      min: 0,
      max: 5,
      left: 24,
      bottom: 24,
      text: ["高", "低"],
      calculable: true,
      itemHeight: 120,
      inRange: {
        color: ["#f7ded2", "#d66a5a", "#8c1f28"]
      },
      textStyle: {
        color: "#6b5b52"
      }
    },
    series: [
      {
        name: "国家级剪纸项目数量",
        type: "map",
        map: "china",
        roam: true,
        zoom: 1.16,
        top: 42,
        bottom: 22,
        label: {
          show: true,
          color: "#4d4038",
          fontSize: 10
        },
        itemStyle: {
          areaColor: "#fbefe3",
          borderColor: "#ffffff",
          borderWidth: 1
        },
        emphasis: {
          label: {
            show: true,
            color: "#8c1f28",
            fontWeight: "bold"
          },
          itemStyle: {
            areaColor: "#c74444"
          }
        },
        data: mapData
      }
    ]
  };

  const rankOption = {
    backgroundColor: "transparent",
    grid: {
      left: 58,
      right: 36,
      top: 24,
      bottom: 24
    },
    tooltip: {
      trigger: "axis",
      axisPointer: {
        type: "shadow"
      },
      formatter: function (params) {
        const p = params[0];
        const info = detailMap[p.name];
        if (!info) return `${p.name}：${p.value} 项`;
        return `
          <div style="max-width:280px;line-height:1.8;">
            <strong style="color:#8c1f28;">${info.province}</strong><br/>
            项目数量：<strong>${info.value}</strong> 项<br/>
            代表项目：${info.projects.join("、")}
          </div>
        `;
      }
    },
    xAxis: {
      type: "value",
      minInterval: 1,
      axisLabel: {
        color: "#6b5b52"
      },
      axisLine: {
        lineStyle: {
          color: "rgba(107, 91, 82, 0.42)"
        }
      },
      splitLine: {
        lineStyle: {
          color: "rgba(107, 91, 82, 0.12)"
        }
      }
    },
    yAxis: {
      type: "category",
      inverse: true,
      data: rankNames,
      axisTick: {
        show: false
      },
      axisLine: {
        show: false
      },
      axisLabel: {
        color: "#3b312c",
        fontSize: 12
      }
    },
    series: [
      {
        name: "项目数量",
        type: "bar",
        data: rankValues,
        barWidth: 15,
        label: {
          show: true,
          position: "right",
          color: "#8c1f28",
          fontWeight: "bold"
        },
        itemStyle: {
          borderRadius: [0, 8, 8, 0],
          color: new echarts.graphic.LinearGradient(1, 0, 0, 0, [
            { offset: 0, color: "#8c1f28" },
            { offset: 1, color: "#d66a5a" }
          ])
        }
      }
    ]
  };

  mapChart.setOption(mapOption);
  rankChart.setOption(rankOption);

  // 地图与柱状图联动：点击地图某省时，高亮柱状图对应项
  mapChart.on("click", function (params) {
    const index = rankNames.indexOf(params.name);
    if (index !== -1) {
      rankChart.dispatchAction({
        type: "highlight",
        seriesIndex: 0,
        dataIndex: index
      });
      setTimeout(() => {
        rankChart.dispatchAction({
          type: "downplay",
          seriesIndex: 0,
          dataIndex: index
        });
      }, 1200);
    }
  });

  window.addEventListener("resize", function () {
    mapChart.resize();
    rankChart.resize();
  });
})();

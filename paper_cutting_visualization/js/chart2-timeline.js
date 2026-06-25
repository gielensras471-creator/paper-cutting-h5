/**
 * 图表2：中国剪纸入选批次演进时间轴
 * 形式：时间轴按钮 + ECharts 柱状/折线组合图 + 批次项目列表
 *
 * 使用前确认：
 * 1. index.html 中已先引入 ./libs/echarts.min.js
 * 2. 页面中存在 #batchTrendChart、#timelineTabs、#batchProjectList 等容器
 */

(function () {
  const batchData = [
  {
    "year": 2006,
    "batch": "第一批",
    "count": 11,
    "cumulative": 11,
    "projects": [
      {
        "name": "蔚县剪纸",
        "province": "河北省",
        "region": "河北省蔚县",
        "protectionUnit": "蔚县文化馆",
        "styleType": "北方民俗型",
        "projectType": "新增项目"
      },
      {
        "name": "丰宁满族剪纸",
        "province": "河北省",
        "region": "河北省丰宁满族自治县",
        "protectionUnit": "丰宁满族自治县非物质文化遗产保护中心",
        "styleType": "民族民俗型",
        "projectType": "新增项目"
      },
      {
        "name": "中阳剪纸",
        "province": "山西省",
        "region": "山西省中阳县",
        "protectionUnit": "中阳县文化旅游融合发展中心（中阳县文物和非物质文化遗产保护中心）",
        "styleType": "北方民俗型",
        "projectType": "新增项目"
      },
      {
        "name": "医巫闾山满族剪纸",
        "province": "辽宁省",
        "region": "辽宁省锦州市",
        "protectionUnit": "锦州市公共文化服务中心",
        "styleType": "民族民俗型",
        "projectType": "新增项目"
      },
      {
        "name": "扬州剪纸",
        "province": "江苏省",
        "region": "江苏省扬州市",
        "protectionUnit": "扬州剪纸博物馆有限公司",
        "styleType": "南方细腻型",
        "projectType": "新增项目"
      },
      {
        "name": "乐清细纹刻纸",
        "province": "浙江省",
        "region": "浙江省乐清市",
        "protectionUnit": "乐清市文化遗产保护中心",
        "styleType": "南方细腻型",
        "projectType": "新增项目"
      },
      {
        "name": "广东剪纸（汕头市）",
        "province": "广东省",
        "region": "广东省汕头市",
        "protectionUnit": "汕头市潮阳区文化馆",
        "styleType": "南方细腻型",
        "projectType": "新增项目"
      },
      {
        "name": "广东剪纸（佛山市）",
        "province": "广东省",
        "region": "广东省佛山市",
        "protectionUnit": "佛山市民间艺术研究社有限公司",
        "styleType": "南方细腻型",
        "projectType": "新增项目"
      },
      {
        "name": "广东剪纸（潮州市）",
        "province": "广东省",
        "region": "广东省潮州市",
        "protectionUnit": "潮州市文化馆",
        "styleType": "南方细腻型",
        "projectType": "新增项目"
      },
      {
        "name": "傣族剪纸",
        "province": "云南省",
        "region": "云南省潞西市",
        "protectionUnit": "芒市文化馆（芒市非物质文化遗产保护中心）",
        "styleType": "民族民俗型",
        "projectType": "新增项目"
      },
      {
        "name": "安塞剪纸",
        "province": "陕西省",
        "region": "陕西省安塞县",
        "protectionUnit": "延安市安塞区文化文物馆（延安市安塞区非物质文化遗产保护中心）",
        "styleType": "北方民俗型",
        "projectType": "新增项目"
      }
    ]
  },
  {
    "year": 2008,
    "batch": "第二批",
    "count": 31,
    "cumulative": 42,
    "projects": [
      {
        "name": "广灵染色剪纸",
        "province": "山西省",
        "region": "山西省广灵县",
        "protectionUnit": "广灵县文化馆",
        "styleType": "北方民俗型",
        "projectType": "扩展项目"
      },
      {
        "name": "和林格尔剪纸",
        "province": "内蒙古自治区",
        "region": "内蒙古自治区和林格尔县",
        "protectionUnit": "和林格尔剪纸学会",
        "styleType": "北方民俗型",
        "projectType": "扩展项目"
      },
      {
        "name": "庄河剪纸",
        "province": "辽宁省",
        "region": "辽宁省庄河市",
        "protectionUnit": "庄河市公共文化服务中心",
        "styleType": "北方民俗型",
        "projectType": "扩展项目"
      },
      {
        "name": "岫岩满族剪纸",
        "province": "辽宁省",
        "region": "辽宁省岫岩满族自治县",
        "protectionUnit": "岫岩满族自治县文化馆",
        "styleType": "民族民俗型",
        "projectType": "扩展项目"
      },
      {
        "name": "新宾满族剪纸",
        "province": "辽宁省",
        "region": "辽宁省新宾满族自治县",
        "protectionUnit": "新宾满族自治县文化馆",
        "styleType": "民族民俗型",
        "projectType": "扩展项目"
      },
      {
        "name": "建平剪纸",
        "province": "辽宁省",
        "region": "辽宁省建平县",
        "protectionUnit": "建平县文旅体育和广播电视技术保障服务中心（建平县文物考古研究所）",
        "styleType": "北方民俗型",
        "projectType": "扩展项目"
      },
      {
        "name": "长白山满族剪纸",
        "province": "吉林省",
        "region": "吉林省通化市",
        "protectionUnit": "通化师范学院",
        "styleType": "民族民俗型",
        "projectType": "扩展项目"
      },
      {
        "name": "方正剪纸",
        "province": "黑龙江省",
        "region": "黑龙江省方正县",
        "protectionUnit": "方正县文化馆",
        "styleType": "北方民俗型",
        "projectType": "扩展项目"
      },
      {
        "name": "上海剪纸",
        "province": "上海市",
        "region": "上海市徐汇区",
        "protectionUnit": "上海市徐汇区人民政府枫林路街道办事处",
        "styleType": "南方细腻型",
        "projectType": "扩展项目"
      },
      {
        "name": "南京剪纸",
        "province": "江苏省",
        "region": "江苏省南京市",
        "protectionUnit": "南京工艺美术有限责任公司",
        "styleType": "南方细腻型",
        "projectType": "扩展项目"
      },
      {
        "name": "徐州剪纸",
        "province": "江苏省",
        "region": "江苏省徐州市",
        "protectionUnit": "徐州文化馆",
        "styleType": "南方细腻型",
        "projectType": "扩展项目"
      },
      {
        "name": "金坛刻纸",
        "province": "江苏省",
        "region": "江苏省金坛市",
        "protectionUnit": "常州市金坛区非物质文化遗产保护中心（常州市金坛区书画院）",
        "styleType": "南方细腻型",
        "projectType": "扩展项目"
      },
      {
        "name": "浦江剪纸",
        "province": "浙江省",
        "region": "浙江省浦江县",
        "protectionUnit": "浦江县非物质文化遗产保护中心",
        "styleType": "南方细腻型",
        "projectType": "扩展项目"
      },
      {
        "name": "阜阳剪纸",
        "province": "安徽省",
        "region": "安徽省阜阳市",
        "protectionUnit": "阜阳市非物质文化遗产保护中心",
        "styleType": "地域综合型",
        "projectType": "扩展项目"
      },
      {
        "name": "泉州（李尧宝）刻纸",
        "province": "福建省",
        "region": "福建省泉州市",
        "protectionUnit": "泉州市鲤城区文化馆",
        "styleType": "南方细腻型",
        "projectType": "扩展项目"
      },
      {
        "name": "漳浦剪纸",
        "province": "福建省",
        "region": "福建省漳浦县",
        "protectionUnit": "漳浦县文化馆",
        "styleType": "南方细腻型",
        "projectType": "扩展项目"
      },
      {
        "name": "柘荣剪纸",
        "province": "福建省",
        "region": "福建省柘荣县",
        "protectionUnit": "柘荣县文化馆",
        "styleType": "南方细腻型",
        "projectType": "扩展项目"
      },
      {
        "name": "瑞昌剪纸",
        "province": "江西省",
        "region": "江西省瑞昌市",
        "protectionUnit": "瑞昌市文化馆",
        "styleType": "地域综合型",
        "projectType": "扩展项目"
      },
      {
        "name": "烟台剪纸",
        "province": "山东省",
        "region": "山东省烟台市",
        "protectionUnit": "烟台市文化馆（烟台市非物质文化遗产保护中心、烟台大剧院运营监督管理服务中心）",
        "styleType": "北方民俗型",
        "projectType": "扩展项目"
      },
      {
        "name": "高密剪纸",
        "province": "山东省",
        "region": "山东省高密市",
        "protectionUnit": "高密市公共文化服务中心",
        "styleType": "北方民俗型",
        "projectType": "扩展项目"
      },
      {
        "name": "莒县过门笺",
        "province": "山东省",
        "region": "山东省莒县",
        "protectionUnit": "莒县文化馆",
        "styleType": "北方民俗型",
        "projectType": "扩展项目"
      },
      {
        "name": "滨州民间剪纸",
        "province": "山东省",
        "region": "山东省滨州市",
        "protectionUnit": "滨州市滨城区文化馆",
        "styleType": "北方民俗型",
        "projectType": "扩展项目"
      },
      {
        "name": "辉县剪纸",
        "province": "河南省",
        "region": "河南省辉县市",
        "protectionUnit": "辉县市文化馆",
        "styleType": "北方民俗型",
        "projectType": "扩展项目"
      },
      {
        "name": "卢氏剪纸",
        "province": "河南省",
        "region": "河南省卢氏县",
        "protectionUnit": "卢氏县人民文化馆",
        "styleType": "北方民俗型",
        "projectType": "扩展项目"
      },
      {
        "name": "灵宝剪纸",
        "province": "河南省",
        "region": "河南省灵宝市",
        "protectionUnit": "灵宝市文化馆",
        "styleType": "北方民俗型",
        "projectType": "扩展项目"
      },
      {
        "name": "鄂州雕花剪纸",
        "province": "湖北省",
        "region": "湖北省鄂州市",
        "protectionUnit": "鄂州市群众艺术馆",
        "styleType": "地域综合型",
        "projectType": "扩展项目"
      },
      {
        "name": "孝感雕花剪纸",
        "province": "湖北省",
        "region": "湖北省孝感市孝南区",
        "protectionUnit": "孝南区文化馆",
        "styleType": "地域综合型",
        "projectType": "扩展项目"
      },
      {
        "name": "仙桃雕花剪纸",
        "province": "湖北省",
        "region": "湖北省仙桃市",
        "protectionUnit": "仙桃市群众艺术馆、仙桃市非物质文化遗产保护中心（仙桃市镇办文化服务管理中心）",
        "styleType": "地域综合型",
        "projectType": "扩展项目"
      },
      {
        "name": "踏虎凿花",
        "province": "湖南省",
        "region": "湖南省泸溪县",
        "protectionUnit": "泸溪县踏虎凿花传习所",
        "styleType": "地域综合型",
        "projectType": "扩展项目"
      },
      {
        "name": "苗族剪纸",
        "province": "贵州省",
        "region": "贵州省剑河县",
        "protectionUnit": "剑河县非物质文化遗产保护中心",
        "styleType": "地域综合型",
        "projectType": "扩展项目"
      },
      {
        "name": "庆阳剪纸",
        "province": "甘肃省",
        "region": "甘肃省镇原县",
        "protectionUnit": "镇原县文化馆",
        "styleType": "北方民俗型",
        "projectType": "扩展项目"
      }
    ]
  },
  {
    "year": 2011,
    "batch": "第三批",
    "count": 5,
    "cumulative": 47,
    "projects": [
      {
        "name": "包头剪纸",
        "province": "内蒙古自治区",
        "region": "内蒙古自治区包头市",
        "protectionUnit": "包头市艺术研究中心（包头市非物质文化遗产保护中心）",
        "styleType": "北方民俗型",
        "projectType": "扩展项目"
      },
      {
        "name": "新干剪纸",
        "province": "江西省",
        "region": "江西省新干县",
        "protectionUnit": "新干县文化馆",
        "styleType": "地域综合型",
        "projectType": "扩展项目"
      },
      {
        "name": "旬邑彩贴剪纸",
        "province": "陕西省",
        "region": "陕西省旬邑县",
        "protectionUnit": "旬邑县文化馆",
        "styleType": "北方民俗型",
        "projectType": "扩展项目"
      },
      {
        "name": "延川剪纸",
        "province": "陕西省",
        "region": "陕西省延川县",
        "protectionUnit": "延川县非物质文化遗产保护传承服务中心（延川县陕北道情研究中心）",
        "styleType": "北方民俗型",
        "projectType": "扩展项目"
      },
      {
        "name": "会宁剪纸",
        "province": "甘肃省",
        "region": "甘肃省会宁县",
        "protectionUnit": "会宁县文化馆",
        "styleType": "北方民俗型",
        "projectType": "扩展项目"
      }
    ]
  },
  {
    "year": 2014,
    "batch": "第四批",
    "count": 6,
    "cumulative": 53,
    "projects": [
      {
        "name": "静乐剪纸",
        "province": "山西省",
        "region": "山西省静乐县",
        "protectionUnit": "静乐县文化馆（静乐县美术馆）",
        "styleType": "北方民俗型",
        "projectType": "扩展项目"
      },
      {
        "name": "桐庐剪纸",
        "province": "浙江省",
        "region": "浙江省桐庐县",
        "protectionUnit": "桐庐县文化发展中心（文化馆、非遗中心）",
        "styleType": "南方细腻型",
        "projectType": "扩展项目"
      },
      {
        "name": "浦城剪纸",
        "province": "福建省",
        "region": "福建省浦城县",
        "protectionUnit": "浦城县文化馆",
        "styleType": "南方细腻型",
        "projectType": "扩展项目"
      },
      {
        "name": "水族剪纸",
        "province": "贵州省",
        "region": "贵州省黔南布依族苗族自治州",
        "protectionUnit": "黔南布依族苗族自治州非物质文化遗产保护中心（黔南布依族苗族自治州文化艺术研究所）",
        "styleType": "民族民俗型",
        "projectType": "扩展项目"
      },
      {
        "name": "定西剪纸",
        "province": "甘肃省",
        "region": "甘肃省定西市",
        "protectionUnit": "定西市非物质文化遗产保护中心",
        "styleType": "北方民俗型",
        "projectType": "扩展项目"
      },
      {
        "name": "回族剪纸",
        "province": "宁夏回族自治区",
        "region": "宁夏回族自治区",
        "protectionUnit": "宁夏回族自治区文化馆（宁夏回族自治区非物质文化遗产保护中心、宁夏回族自治区展览馆）",
        "styleType": "民族民俗型",
        "projectType": "扩展项目"
      }
    ]
  },
  {
    "year": 2021,
    "batch": "第五批",
    "count": 3,
    "cumulative": 56,
    "projects": [
      {
        "name": "太原剪纸",
        "province": "山西省",
        "region": "山西省太原市",
        "protectionUnit": "山西上林苑传统剪纸艺术研究所",
        "styleType": "北方民俗型",
        "projectType": "扩展项目"
      },
      {
        "name": "海伦剪纸",
        "province": "黑龙江省",
        "region": "黑龙江省绥化市海伦市",
        "protectionUnit": "海伦市文化馆",
        "styleType": "北方民俗型",
        "projectType": "扩展项目"
      },
      {
        "name": "梅山剪纸",
        "province": "湖南省",
        "region": "湖南省益阳市安化县",
        "protectionUnit": "湖南省梅山剪纸文化有限责任公司",
        "styleType": "地域综合型",
        "projectType": "扩展项目"
      }
    ]
  }
];

  const chartEl = document.getElementById("batchTrendChart");
  const tabsEl = document.getElementById("timelineTabs");
  const listEl = document.getElementById("batchProjectList");
  const selectedBatchLabelEl = document.getElementById("selectedBatchLabel");
  const selectedYearTitleEl = document.getElementById("selectedYearTitle");
  const selectedNewCountEl = document.getElementById("selectedNewCount");
  const selectedCumulativeCountEl = document.getElementById("selectedCumulativeCount");

  if (!chartEl || !tabsEl || !listEl) {
    console.error("缺少图表2所需容器，请检查 HTML 结构。");
    return;
  }

  if (typeof echarts === "undefined") {
    console.error("ECharts 未成功加载，请检查 ./libs/echarts.min.js 路径。");
    return;
  }

  const chart = echarts.init(chartEl);

  const years = batchData.map((item) => String(item.year));
  const newCounts = batchData.map((item) => item.count);
  const cumulativeCounts = batchData.map((item) => item.cumulative);

  let activeIndex = 0;

  function renderTabs() {
    tabsEl.innerHTML = batchData.map((item, index) => `
      <button class="timeline-btn ${index === activeIndex ? "active" : ""}" data-index="${index}">
        <strong>${item.year}</strong>
        <span>${item.batch} · 新增 ${item.count} 项</span>
      </button>
    `).join("");

    tabsEl.querySelectorAll(".timeline-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const index = Number(btn.dataset.index);
        setActiveBatch(index);
      });
    });
  }

  function projectCardTemplate(project) {
    return `
      <article class="project-card">
        <h3>${project.name}</h3>
        <div class="project-meta">
          <span><strong>申报地区：</strong>${project.region}</span>
          <span><strong>保护单位：</strong>${project.protectionUnit}</span>
          <span class="badge">${project.styleType}</span>
        </div>
      </article>
    `;
  }

  function renderDetail(index) {
    const item = batchData[index];
    selectedBatchLabelEl.textContent = `第 ${index + 1} 个时间节点`;
    selectedYearTitleEl.textContent = `${item.year} ${item.batch}`;
    selectedNewCountEl.textContent = item.count;
    selectedCumulativeCountEl.textContent = item.cumulative;
    listEl.innerHTML = item.projects.map(projectCardTemplate).join("");
  }

  function renderChart() {
    const option = {
      backgroundColor: "transparent",
      tooltip: {
        trigger: "axis",
        axisPointer: {
          type: "cross",
          crossStyle: {
            color: "#8c1f28"
          }
        },
        backgroundColor: "rgba(255,253,249,0.96)",
        borderColor: "#d7b57a",
        borderWidth: 1,
        textStyle: {
          color: "#2f2a27"
        },
        formatter: function (params) {
          const year = params[0].axisValue;
          const item = batchData.find((d) => String(d.year) === String(year));
          if (!item) return "";
          return `
            <div style="line-height:1.8;max-width:280px;">
              <strong style="color:#8c1f28;font-size:15px;">${item.year} ${item.batch}</strong><br/>
              本批新增：<strong>${item.count}</strong> 项<br/>
              累计项目：<strong>${item.cumulative}</strong> 项<br/>
              点击柱体可查看该批项目明细
            </div>
          `;
        }
      },
      legend: {
        top: 10,
        right: 24,
        data: ["本批新增", "累计数量"],
        textStyle: {
          color: "#6b5b52"
        }
      },
      grid: {
        left: 56,
        right: 72,
        top: 70,
        bottom: 56
      },
      xAxis: [
        {
          type: "category",
          data: years,
          axisPointer: {
            type: "shadow"
          },
          axisLine: {
            lineStyle: {
              color: "rgba(107, 91, 82, 0.42)"
            }
          },
          axisLabel: {
            color: "#4d4038",
            fontWeight: "bold"
          }
        }
      ],
      yAxis: [
        {
          type: "value",
          name: "新增项目",
          min: 0,
          max: 35,
          interval: 5,
          nameTextStyle: {
            color: "#6b5b52"
          },
          axisLabel: {
            color: "#6b5b52",
            formatter: "{value} 项"
          },
          splitLine: {
            lineStyle: {
              color: "rgba(107, 91, 82, 0.12)"
            }
          }
        },
        {
          type: "value",
          name: "累计项目",
          min: 0,
          max: 60,
          interval: 10,
          nameTextStyle: {
            color: "#6b5b52"
          },
          axisLabel: {
            color: "#6b5b52",
            formatter: "{value} 项"
          },
          splitLine: {
            show: false
          }
        }
      ],
      series: [
        {
          name: "本批新增",
          type: "bar",
          data: newCounts,
          barWidth: 42,
          label: {
            show: true,
            position: "top",
            color: "#8c1f28",
            fontWeight: "bold",
            formatter: "{c}"
          },
          itemStyle: {
            borderRadius: [12, 12, 0, 0],
            color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
              { offset: 0, color: "#8c1f28" },
              { offset: 1, color: "#d66a5a" }
            ])
          },
          emphasis: {
            itemStyle: {
              color: "#b83232"
            }
          }
        },
        {
          name: "累计数量",
          type: "line",
          yAxisIndex: 1,
          data: cumulativeCounts,
          symbol: "circle",
          symbolSize: 10,
          smooth: true,
          lineStyle: {
            width: 4,
            color: "#c9a14a"
          },
          itemStyle: {
            color: "#c9a14a",
            borderColor: "#fffdf9",
            borderWidth: 2
          },
          label: {
            show: true,
            position: "top",
            color: "#8c1f28",
            fontWeight: "bold",
            formatter: "{c}"
          }
        }
      ]
    };

    chart.setOption(option);

    chart.off("click");
    chart.on("click", function (params) {
      if (params.componentType !== "series") return;
      setActiveBatch(params.dataIndex);
    });
  }

  function setActiveBatch(index) {
    activeIndex = index;
    renderTabs();
    renderDetail(index);

    chart.dispatchAction({
      type: "downplay",
      seriesIndex: 0
    });

    chart.dispatchAction({
      type: "highlight",
      seriesIndex: 0,
      dataIndex: index
    });
  }

  renderTabs();
  renderChart();
  renderDetail(activeIndex);

  window.addEventListener("resize", function () {
    chart.resize();
  });
})();

/* =========================================================
   Timeplex B2B Landing Page — Interactive Behaviors
   ========================================================= */

(() => {
  // 1. Rotating Hero Keyword (Snug + Timeplex inspired)
  const rotatingEl = document.getElementById("rotatingHeadline");
  const rotatingPhrases = [
    "말 안 통해도",
    "노쇼 걱정 없이",
    "첫 달 무료로",
    "월 1~3만 원으로"
  ];
  let phraseIdx = 0;

  if (rotatingEl) {
    setInterval(() => {
      rotatingEl.classList.add("is-switching");
      setTimeout(() => {
        phraseIdx = (phraseIdx + 1) % rotatingPhrases.length;
        rotatingEl.textContent = rotatingPhrases[phraseIdx];
        rotatingEl.classList.remove("is-switching");
      }, 240);
    }, 2800);
  }

  // 2. Mobile Navigation Drawer
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileNav = document.getElementById("mobileNav");

  if (mobileMenuBtn && mobileNav) {
    mobileMenuBtn.addEventListener("click", () => {
      const isOpen = !mobileNav.hidden;
      mobileNav.hidden = isOpen;
      mobileMenuBtn.setAttribute("aria-expanded", String(!isOpen));
    });

    mobileNav.querySelectorAll("a, button").forEach((el) => {
      el.addEventListener("click", () => {
        mobileNav.hidden = true;
        mobileMenuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 3. Interactive Live Multilingual Chat Simulator
  const simScenarios = {
    en: {
      badge: "English",
      channel: "외국인 고객 화면 (Instagram DM)",
      payItem: "K-Scalp Spa + Haircut (2 Guests)",
      paySub: "Deposit ₩30,000 · Apple Pay / Visa / Mastercard",
      guestMessages: [
        {
          sender: "guest",
          foreign: "Hi! Can I book a scalp spa + haircut for 2 people tomorrow at 3pm? Do you accept Apple Pay?",
          korean: "안녕하세요! 내일 오후 3시에 헤드스파 + 컷 2명 예약 가능할까요? 애플페이 결제도 되나요?"
        }
      ],
      replies: {
        confirm: {
          korean: "네 가능합니다! 아래 링크에서 예약금 결제하시면 바로 확정돼요 😊",
          foreign: "Yes, we have availability! Please complete the deposit via the link below to confirm right away 😊"
        },
        duration: {
          korean: "두 분 동시 시술 가능하고, 소요 시간은 약 90분입니다.",
          foreign: "Both of you can receive the treatment at the same time. It takes about 90 minutes."
        },
        location: {
          korean: "강남역 11번 출구 도보 3분 거리입니다. 영문 지도도 보내드릴게요!",
          foreign: "We're a 3-minute walk from Gangnam Station Exit 11. I'll send you the English map link too!"
        }
      }
    },
    ja: {
      badge: "日本語",
      channel: "외국인 고객 화면 (LINE)",
      payItem: "小顔エステ + 鎮静ケア (1名様)",
      paySub: "予約金 ₩30,000 · Apple Pay / JCB / Visa",
      guestMessages: [
        {
          sender: "guest",
          foreign: "こんにちは！明日の15時に小顔管理と水分ケアを2名で予約できますか？クレジットカードは使えますか？",
          korean: "안녕하세요! 내일 오후 3시에 윤곽 관리랑 수분 케어 2명 예약 가능할까요? 해외 카드 결제 되나요?"
        }
      ],
      replies: {
        confirm: {
          korean: "네 가능합니다! 아래 링크에서 예약금 결제하시면 바로 확정돼요 😊",
          foreign: "はい、ご予約可能です！下のリンクから予約金をお支払いいただくとすぐ確定されます😊"
        },
        duration: {
          korean: "두 분 동시 시술 가능하고, 소요 시간은 약 90분입니다.",
          foreign: "お二人様同時に施術可能で、所要時間は約90分です。"
        },
        location: {
          korean: "강남역 11번 출구 도보 3분 거리입니다. 영문 지도도 보내드릴게요!",
          foreign: "江南駅11番出口から徒歩3分です。日本語対応の地図リンクもお送りしますね！"
        }
      }
    },
    zh: {
      badge: "中文",
      channel: "외국인 고객 화면 (WhatsApp)",
      payItem: "韩式头皮SPA + 造型剪发 (2位)",
      paySub: "定金 ₩30,000 · Apple Pay / Visa / UnionPay",
      guestMessages: [
        {
          sender: "guest",
          foreign: "你好！明天下午3点可以预约两位头皮SPA和剪发吗？支持Apple Pay付款吗？",
          korean: "안녕하세요! 내일 오후 3시에 두피스파랑 컷 2명 예약할 수 있나요? 애플페이 결제 가능한가요?"
        }
      ],
      replies: {
        confirm: {
          korean: "네 가능합니다! 아래 링크에서 예약금 결제하시면 바로 확정돼요 😊",
          foreign: "可以的！点击下方链接支付定金后即可马上为您确认预约😊"
        },
        duration: {
          korean: "두 분 동시 시술 가능하고, 소요 시간은 약 90분입니다.",
          foreign: "两位可以同时进行护理，全程大约需要90分钟。"
        },
        location: {
          korean: "강남역 11번 출구 도보 3분 거리입니다. 영문 지도도 보내드릴게요!",
          foreign: "距离江南站11号出口步行仅3分钟，我把地图导航链接发给您！"
        }
      }
    },
    th: {
      badge: "ไทย",
      channel: "외국인 고객 화면 (Instagram DM)",
      payItem: "K-Beauty Facial & Glow Care (2 ท่าน)",
      paySub: "มัดจำ ₩30,000 · Apple Pay / Visa / Mastercard",
      guestMessages: [
        {
          sender: "guest",
          foreign: "สวัสดีค่ะ พรุ่งนี้บ่าย 3 โมง จองทำหน้า 2 คนได้ไหมคะ? จ่ายผ่าน Apple Pay ได้ไหมคะ?",
          korean: "안녕하세요! 내일 오후 3시에 피부 관리 2명 예약 가능할까요? 애플페이로 결제할 수 있나요?"
        }
      ],
      replies: {
        confirm: {
          korean: "네 가능합니다! 아래 링크에서 예약금 결제하시면 바로 확정돼요 😊",
          foreign: "จองได้ค่ะ! ชำระเงินมัดจำผ่านลิงก์ด้านล่างเพื่อยืนยันการจองได้เลยนะคะ 😊"
        },
        duration: {
          korean: "두 분 동시 시술 가능하고, 소요 시간은 약 90분입니다.",
          foreign: "สามารถทำพร้อมกัน 2 ท่านได้ค่ะ ใช้เวลาประมาณ 90 นาทีค่ะ"
        },
        location: {
          korean: "강남역 11번 출구 도보 3분 거리입니다. 영문 지도도 보내드릴게요!",
          foreign: "เดิน 3 นาทีจากสถานีกังนัม ทางออก 11 ค่ะ เดี๋ยวส่งลิงก์แผนที่ให้นะคะ!"
        }
      }
    }
  };

  let currentLang = "en";
  const guestChatLog = document.getElementById("guestChatLog");
  const ownerChatLog = document.getElementById("ownerChatLog");
  const guestLangBadge = document.getElementById("guestLangBadge");
  const guestScreenTitle = document.getElementById("guestScreenTitle");
  const guestPayItem = document.getElementById("guestPayItem");
  const guestPaySub = document.getElementById("guestPaySub");
  const simPayBtn = document.getElementById("simPayBtn");

  function renderSimulator(lang) {
    currentLang = lang;
    const data = simScenarios[lang];
    if (!data || !guestChatLog || !ownerChatLog) return;

    guestLangBadge.textContent = data.badge;
    guestScreenTitle.textContent = data.channel;
    guestPayItem.textContent = data.payItem;
    guestPaySub.textContent = data.paySub;

    if (simPayBtn) {
      simPayBtn.classList.remove("is-paid");
      simPayBtn.textContent = " Pay 예약 확정";
    }

    guestChatLog.innerHTML = "";
    ownerChatLog.innerHTML = "";

    data.guestMessages.forEach((m) => {
      appendGuestBubble(m.foreign, "out", "외국인 고객 (원문)");
      appendOwnerBubble(m.korean, m.foreign, "in", `외국인 문의 → 한국어 자동 번역 (${data.badge})`);
    });
  }

  function appendGuestBubble(text, dir, meta) {
    const div = document.createElement("div");
    div.className = `chat-bubble chat-bubble--${dir}`;
    div.innerHTML = `<span class="chat-bubble__meta">${meta}</span>${text}`;
    guestChatLog.appendChild(div);
    guestChatLog.scrollTop = guestChatLog.scrollHeight;
  }

  function appendOwnerBubble(koText, origText, dir, meta) {
    const div = document.createElement("div");
    div.className = `chat-bubble chat-bubble--${dir}`;
    const origHtml = origText ? `<span class="chat-bubble__orig">원문: ${origText}</span>` : "";
    div.innerHTML = `<span class="chat-bubble__meta">${meta}</span>${koText}${origHtml}`;
    ownerChatLog.appendChild(div);
    ownerChatLog.scrollTop = ownerChatLog.scrollHeight;
  }

  document.querySelectorAll(".sim-lang-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".sim-lang-tab").forEach((t) => {
        t.classList.remove("is-active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("is-active");
      tab.setAttribute("aria-selected", "true");
      renderSimulator(tab.dataset.lang);
    });
  });

  const simReplyHint = document.getElementById("simReplyHint");

  document.querySelectorAll(".sim-reply-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.reply;
      const reply = simScenarios[currentLang]?.replies?.[key];
      if (!reply) return;

      appendOwnerBubble(reply.korean, null, "out", "원장님 한국어 발송");
      setTimeout(() => {
        appendGuestBubble(
          reply.foreign,
          "in",
          `매장 답변 · ${simScenarios[currentLang].badge} 자동 번역됨`
        );
        if (simReplyHint) {
          simReplyHint.textContent = `✓ ${simScenarios[currentLang].badge}로 자동 번역 전송 완료! 외국인 고객 화면을 확인해 보세요.`;
        }
      }, 220);
    });
  });

  if (simPayBtn) {
    simPayBtn.addEventListener("click", () => {
      simPayBtn.classList.add("is-paid");
      simPayBtn.textContent = "✓ 결제·예약 확정 완료!";
      appendOwnerBubble(
        "🎉 [예약 확정 알림] 외국인 고객이 Apple Pay로 예약금 ₩30,000 결제를 완료해 일정표에 자동 등록되었습니다.",
        null,
        "in",
        "타임플렉스 자동 알림"
      );
    });
  }

  renderSimulator("en");

  // 4. Industry Playbook Interactive Tabs
  const industryData = {
    hair: {
      img: "assets/hero-salon.jpg",
      alt: "헤어미용 프랜차이즈 살롱 공간",
      stat: "<strong>헤어·스파 92개+ 매장</strong>이 이미 타임플렉스로 외국인 예약을 받고 있어요",
      eyebrow: "1차 핵심 파트너 · 프랜차이즈 본사 & 헤어 살롱",
      title: "전 지점 외국인 응대를 월 1~3만 원으로 표준화하세요",
      lead: "K-헤어·퍼스널 컷·두피스파를 찾는 외국인 관광객이 폭발적으로 늘고 있습니다. 지점마다 통역 직원을 둘 필요 없이, 본사와 각 지점이 디자이너별 외국인 예약·선결제·상담을 한 번에 관리할 수 있습니다.",
      cta: "헤어 프랜차이즈·살롱 무료 체험 신청 →",
      modalIndustry: "헤어미용 프랜차이즈 (본사/다지점)",
      points: [
        {
          title: "디자이너·시술별 정확한 시간 배정",
          desc: "컷, 펌, 염색, 헤드스파 등 시술 소요시간과 담당 디자이너 스케줄에 맞춰 중복 예약 방지"
        },
        {
          title: "스타일 사진 주고받기 + 시술 금액 사전 안내",
          desc: "외국인이 원하는 헤어 레퍼런스 사진을 보내면 기장 추가·탈색 여부까지 한국어로 편하게 사전 상담"
        },
        {
          title: "프랜차이즈 본사 다지점 일괄 세팅 지원",
          desc: "지점별 메뉴판 다국어 변환 및 본사 통합 현황 확인, 프랜차이즈 제휴 전용 혜택 제공"
        }
      ]
    },
    esthetic: {
      img: "assets/aesthetic-studio.jpg",
      alt: "서울 프리미엄 에스테틱 및 스킨케어 샵 공간",
      stat: "<strong>1인 원장님 샵</strong>도 시술 중 놓치는 외국인 문의 없이 자동 예약 확정",
      eyebrow: "1차 핵심 파트너 · 에스테틱 & 스킨케어 샵",
      title: "시술 중에도 외국인 문의·예약금 결제까지 알아서 척척",
      lead: "손 관리를 하는 동안 스마트폰을 볼 수 없는 에스테틱 원장님에게 딱 맞습니다. 외국인 사전상담 앱으로 방문 전 피부 고민과 주의사항을 미리 받아두고, 해외카드 예약금 결제까지 자동으로 마무리할 수 있습니다.",
      cta: "에스테틱·스킨케어 무료 체험 신청 →",
      modalIndustry: "에스테틱 · 스킨케어",
      points: [
        {
          title: "1인 룸·베드별 여유 시간(버퍼) 자동 설정",
          desc: "관리 후 룸 정리와 소독 시간까지 계산해 무리 없는 쾌적한 예약 스케줄 유지"
        },
        {
          title: "피부 고민·코스 추천 한국어 사진 상담",
          desc: "민감성 피부, 윤곽 관리, 웨딩·여행 케어 등 섬세한 상담도 한국어 한 줄로 자연스럽게 소통"
        },
        {
          title: "예약금 선결제로 당일 노쇼(No-Show) 제로",
          desc: "1시간 이상 비면 타격이 큰 에스테틱, 해외카드·애플페이 예약금으로 노쇼 손실 완벽 차단"
        }
      ]
    },
    lash: {
      img: "assets/aesthetic-studio.jpg",
      alt: "속눈썹 및 반영구 뷰티 스튜디오",
      stat: "<strong>속눈썹·반영구</strong> 디자인 사진 상담과 주의사항 안내를 다국어로 자동화",
      eyebrow: "확장 K-뷰티 업종 · 속눈썹 & 반영구 샵",
      title: "디자인 사진 상담부터 시술 전 주의사항 안내까지 한 번에",
      lead: "한국식 자연눈썹·속눈썹 펌은 외국인 여행객의 필수 코스입니다. 시술 전 반드시 알려야 하는 주의사항과 리터치 정책을 고객 모국어로 자동 발송하고 예약금까지 간편하게 받으세요.",
      cta: "속눈썹·반영구 무료 체험 신청 →",
      modalIndustry: "속눈썹 · 반영구",
      points: [
        {
          title: "원하는 컬·눈썹 디자인 사진 바로 상담",
          desc: "인스타 DM으로 날아오는 외국인 디자인 문의를 앱 하나에서 한국어로 확인하고 즉시 답장"
        },
        {
          title: "시술 전·후 주의사항 다국어 자동 안내",
          desc: "화장 여부, 리터치 기간, 관리 방법 등 반복 설명할 내용을 고객 언어로 깔끔하게 전달"
        },
        {
          title: "월 1만 원 스타터로 1인 샵 부담 제로",
          desc: "첫 달 무료(제휴코드 입력 시 6개월 무료) 후에도 월 커피 두 잔 값(1만 원)으로 다국어 상담·예약 운영 (예약 수수료 업종별 문의)"
        }
      ]
    },
    scrub: {
      img: "assets/hero-salon.jpg",
      alt: "프라이빗 세신샵 및 헤드스파 공간",
      stat: "<strong>K-세신·프라이빗 스파</strong> 외국인 여행객 2인·단체 예약 수요 폭증 업종",
      eyebrow: "확장 K-뷰티 업종 · 세신샵 & 프라이빗 스파",
      title: "외국인이 가장 많이 찾는 K-세신, 룸 배정·선결제를 깔끔하게",
      lead: "유튜브와 틱톡을 보고 방문하는 외국인 K-세신 고객! 1인실·커플실·단체 예약과 코스별 추가 옵션을 다국어 예약 링크에 담아두고, 사전상담 앱으로 주의사항까지 미리 확인받으면 현장 응대가 훨씬 수월해집니다.",
      cta: "세신샵·스파 무료 체험 신청 →",
      modalIndustry: "세신샵 · 헤드스파",
      points: [
        {
          title: "1인·커플·가족 단체 예약 및 룸 자동 배정",
          desc: "룸 개수와 관리사 인원에 맞춰 가능한 시간대만 외국인에게 실시간으로 열어줍니다"
        },
        {
          title: "코스별 옵션·준비물 안내 다국어 제공",
          desc: "세신, 오일 마사지, 팩 등 코스 차이를 사전상담 앱과 예약 페이지에서 모국어로 명확히 안내"
        },
        {
          title: "해외 여행 플랫폼(OTA) 예약까지 한 화면 통합",
          desc: "기존 해외 여행사 예약과 자체 인스타·구글 예약을 일정표 하나에서 중복 없이 관리"
        }
      ]
    },
    medical: {
      img: "assets/aesthetic-studio.jpg",
      alt: "피부과 및 뷰티 병의원 상담 공간",
      stat: "<strong>피부과·병의원</strong> 다국어 코디네이터 인건비 부담을 확 줄이는 AI 상담",
      eyebrow: "확장 메디컬 업종 · 피부과 & 뷰티 병의원",
      title: "통역 코디네이터 채용 전, AI 다국어 상담으로 외국인 환자 유치",
      lead: "영어·일본어·중국어 통역 직원을 모두 뽑기엔 고정비가 너무 큽니다. 타임플렉스로 시술 문의·사전 안내·예약금 결제까지 자동화하고, 내원 전 상담 이력을 한국어로 한눈에 정리하세요.",
      cta: "피부과·병의원 도입 상담 신청 →",
      modalIndustry: "피부과 · 병의원",
      points: [
        {
          title: "다국어 상담 이력 통합 & 팀원 공동 응대",
          desc: "상담실장·데스크 직원 여러 명이 PC와 앱에서 외국인 환자 문의를 놓치지 않고 실시간 분담"
        },
        {
          title: "사전 안내 및 AI 외국어 전화 응대 우선 지원",
          desc: "시술 가격·회복 기간·여권 지참 등 반복 문의는 빠르게 안내하고, 못 받은 외국어 전화도 AI가 요약"
        },
        {
          title: "구글·인스타·ChatGPT로 자체 외국인 직예약 채널 확보",
          desc: "외국인 환자가 직접 검색하고 예약하는 병원 전용 다국어 채널 구축 (병의원 수수료 조건 별도 문의)"
        }
      ]
    }
  };

  const industryImg = document.getElementById("industryImg");
  const industryStat = document.getElementById("industryStat");
  const industryEyebrow = document.getElementById("industryEyebrow");
  const industryTitle = document.getElementById("industryTitle");
  const industryLead = document.getElementById("industryLead");
  const industryPoints = document.getElementById("industryPoints");
  const industryCtaBtn = document.getElementById("industryCtaBtn");
  let activeModalIndustry = industryData.hair.modalIndustry;

  document.querySelectorAll(".industry-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      const key = tab.dataset.industry;
      const item = industryData[key];
      if (!item) return;

      document.querySelectorAll(".industry-tab").forEach((t) => {
        t.classList.remove("is-active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("is-active");
      tab.setAttribute("aria-selected", "true");

      industryImg.src = item.img;
      industryImg.alt = item.alt;
      industryStat.innerHTML = item.stat;
      industryEyebrow.textContent = item.eyebrow;
      industryTitle.textContent = item.title;
      industryLead.textContent = item.lead;
      industryCtaBtn.textContent = item.cta;
      activeModalIndustry = item.modalIndustry;

      industryPoints.innerHTML = item.points
        .map(
          (p) => `
          <div class="industry-point">
            <strong>${p.title}</strong>
            <span>${p.desc}</span>
          </div>
        `
        )
        .join("");
    });
  });

  // 4.5 Mobile Competitor Comparison Switcher & Pricing Carousel Sync
  const compareTableWrap = document.getElementById("compareTableWrap");
  document.querySelectorAll(".compare-mobile-tab").forEach((tab) => {
    tab.addEventListener("click", () => {
      document.querySelectorAll(".compare-mobile-tab").forEach((t) => {
        t.classList.remove("is-active");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("is-active");
      tab.setAttribute("aria-selected", "true");
      if (compareTableWrap) {
        compareTableWrap.dataset.mobileCompare = tab.dataset.compareCol;
      }
    });
  });

  const pricingGrid = document.getElementById("pricingGrid");
  const pricingTabs = Array.from(document.querySelectorAll(".pricing-mobile-tab"));
  const priceCards = pricingGrid ? Array.from(pricingGrid.querySelectorAll(".price-card")) : [];

  function setActivePricingTab(idx) {
    pricingTabs.forEach((t, i) => {
      t.classList.toggle("is-active", i === idx);
    });
  }

  pricingTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const idx = Number(tab.dataset.planIdx);
      setActivePricingTab(idx);
      const card = priceCards[idx];
      if (pricingGrid && card) {
        const left = card.offsetLeft - (pricingGrid.clientWidth - card.clientWidth) / 2;
        pricingGrid.scrollTo({ left: Math.max(0, left), behavior: "smooth" });
      }
    });
  });

  if (pricingGrid && priceCards.length) {
    // Center the popular "Pro" plan on mobile initial view so Starter peeks left & Franchise peeks right
    if (window.matchMedia("(max-width: 720px)").matches && priceCards[1]) {
      requestAnimationFrame(() => {
        const card = priceCards[1];
        const left = card.offsetLeft - (pricingGrid.clientWidth - card.clientWidth) / 2;
        pricingGrid.scrollLeft = Math.max(0, left);
      });
    }

    let scrollTimer;
    pricingGrid.addEventListener("scroll", () => {
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(() => {
        const center = pricingGrid.scrollLeft + pricingGrid.clientWidth / 2;
        let closestIdx = 0;
        let minDist = Infinity;
        priceCards.forEach((card, idx) => {
          const cardCenter = card.offsetLeft + card.clientWidth / 2;
          const dist = Math.abs(cardCenter - center);
          if (dist < minDist) {
            minDist = dist;
            closestIdx = idx;
          }
        });
        setActivePricingTab(closestIdx);
      }, 80);
    });
  }

  // 5. Free Trial / Consultation Modal
  const applyModal = document.getElementById("applyModal");
  const closeModalBtn = document.getElementById("closeModalBtn");
  const closeSuccessBtn = document.getElementById("closeSuccessBtn");
  const applyForm = document.getElementById("applyForm");
  const modalFormWrap = document.getElementById("modalFormWrap");
  const modalSuccessWrap = document.getElementById("modalSuccessWrap");
  const modalSuccessDesc = document.getElementById("modalSuccessDesc");
  const fIndustry = document.getElementById("fIndustry");
  const fPlan = document.getElementById("fPlan");

  function openModal(source) {
    if (!applyModal) return;
    modalFormWrap.hidden = false;
    modalSuccessWrap.hidden = true;

    if (source === "industry" && fIndustry) {
      fIndustry.value = activeModalIndustry;
    }
    if (source === "starter" && fPlan) {
      fPlan.selectedIndex = 0;
    } else if (source === "pro" && fPlan) {
      fPlan.selectedIndex = 1;
    } else if (source === "franchise" && fPlan) {
      fPlan.selectedIndex = 2;
      if (fIndustry) fIndustry.value = "헤어미용 프랜차이즈 (본사/다지점)";
    }

    applyModal.hidden = false;
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    if (!applyModal) return;
    applyModal.hidden = true;
    document.body.style.overflow = "";
  }

  document.querySelectorAll("[data-open-modal]").forEach((btn) => {
    btn.addEventListener("click", () => openModal(btn.dataset.openModal));
  });

  if (closeModalBtn) closeModalBtn.addEventListener("click", closeModal);
  if (closeSuccessBtn) closeSuccessBtn.addEventListener("click", closeModal);

  if (applyModal) {
    applyModal.addEventListener("click", (e) => {
      if (e.target === applyModal) closeModal();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && applyModal && !applyModal.hidden) {
      closeModal();
    }
  });

  if (applyForm) {
    applyForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const shop = document.getElementById("fShop").value.trim();
      const name = document.getElementById("fName").value.trim();
      const referral = (document.getElementById("fReferral")?.value || "").trim();
      const industry = fIndustry.value;
      const benefitText = referral
        ? `제휴코드(<strong>${referral}</strong>) 적용 · <strong>6개월 무료 혜택</strong>`
        : `<strong>첫 달 무료 혜택</strong> (제휴코드 보유 시 상담 중 전달 가능)`;

      modalSuccessDesc.innerHTML = `<strong>${shop} (${industry})</strong> ${name}님, 신청이 완료되었습니다.<br />남겨주신 연락처로 담당자가 빠르게 연락드려 ${benefitText} 및 다국어 메뉴 세팅을 도와드리겠습니다.`;
      modalFormWrap.hidden = true;
      modalSuccessWrap.hidden = false;
      applyForm.reset();
    });
  }
})();

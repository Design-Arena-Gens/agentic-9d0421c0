'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const relationshipTips = [
  {
    title: "قوة الاستماع الفعّال",
    content: "الاستماع الحقيقي ليس فقط سماع الكلمات، بل فهم المشاعر. عندما يتحدث شريكك، اترك هاتفك وانظر في عينيه. هذه اللحظات البسيطة تبني جسور الثقة.",
    emoji: "👂💕",
    color: "from-pink-500 to-rose-500"
  },
  {
    title: "التعبير عن التقدير",
    content: "قل 'شكراً' على الأشياء الصغيرة. فنجان قهوة، ابتسامة، كلمة طيبة. التقدير اليومي يحافظ على لهب الحب مشتعلاً.",
    emoji: "🙏✨",
    color: "from-purple-500 to-indigo-500"
  },
  {
    title: "المساحة الشخصية",
    content: "الحب الحقيقي لا يعني الالتصاق الدائم. امنح شريكك وقتاً لنفسه، فالاستقلالية تقوي العلاقة ولا تضعفها.",
    emoji: "🌟💫",
    color: "from-blue-500 to-cyan-500"
  },
  {
    title: "حل المشاكل بهدوء",
    content: "في الخلاف، تذكر أن المشكلة ليست في الطرف الآخر بل في الموقف. تحدثا بهدوء وابحثا عن حلول معاً، لا تنتصر على شريكك بل انتصرا معاً.",
    emoji: "🤝💚",
    color: "from-green-500 to-emerald-500"
  },
  {
    title: "المفاجآت الصغيرة",
    content: "رسالة حب غير متوقعة، هدية بسيطة، موعد مفاجئ. هذه اللحظات تخلق ذكريات جميلة وتبقي الرومانسية حية.",
    emoji: "🎁❤️",
    color: "from-red-500 to-pink-500"
  },
  {
    title: "الاعتذار بصدق",
    content: "الاعتراف بالخطأ قوة وليس ضعف. اعتذر بصدق عندما تخطئ، ولا تبرر دائماً. كلمة 'آسف' الصادقة تشفي الكثير.",
    emoji: "🙇💙",
    color: "from-indigo-500 to-purple-500"
  },
  {
    title: "الضحك معاً",
    content: "الضحك هو الغراء الذي يربط القلوب. شاركا اللحظات المضحكة، شاهدا كوميديا، اصنعا ذكريات سعيدة. الفرح المشترك يقوي الرابطة.",
    emoji: "😄🎉",
    color: "from-yellow-500 to-orange-500"
  },
  {
    title: "الدعم في الأوقات الصعبة",
    content: "كن السند عندما تشتد الرياح. في اللحظات الصعبة، وجودك وكلماتك المطمئنة أهم من أي حل. كن الأمان لشريكك.",
    emoji: "🤗💪",
    color: "from-teal-500 to-green-500"
  },
  {
    title: "التواصل الصادق",
    content: "قل ما تشعر به دون خوف. الصراحة بلطف تبني جسور الثقة. لا تفترض أن الطرف الآخر يقرأ أفكارك، بل عبّر بوضوح.",
    emoji: "💬💖",
    color: "from-pink-500 to-purple-500"
  },
  {
    title: "الاحتفال بالإنجازات",
    content: "افرح بنجاحات شريكك كأنها نجاحاتك. كن أول المهنئين وأكثرهم فخراً. النجاح المشترك يصنع سعادة مضاعفة.",
    emoji: "🏆🎊",
    color: "from-orange-500 to-red-500"
  },
  {
    title: "الاحترام المتبادل",
    content: "احترم آراء شريكك حتى لو اختلفت معها. الاختلاف طبيعي، لكن الاحترام أساسي. تذكر أنكما فريق واحد.",
    emoji: "🤝✨",
    color: "from-blue-500 to-purple-500"
  },
  {
    title: "الوقت النوعي",
    content: "ليس المهم كم من الوقت تقضيان معاً، بل كيف تقضيانه. ساعة واحدة بدون هاتف أفضل من يوم كامل بدون تواصل حقيقي.",
    emoji: "⏰💕",
    color: "from-rose-500 to-pink-500"
  },
  {
    title: "الثقة والشفافية",
    content: "الثقة لا تُطلب بل تُبنى. كن شفافاً في أفعالك وصادقاً في كلماتك. الثقة هي الأساس الذي يقوم عليه كل شيء.",
    emoji: "🔐💙",
    color: "from-cyan-500 to-blue-500"
  },
  {
    title: "قبول العيوب",
    content: "لا أحد كامل، والكمال ممل. تقبل عيوب شريكك كما تقبل مزاياه. الحب الحقيقي يرى العيوب ويحب رغمها.",
    emoji: "💝🌈",
    color: "from-purple-500 to-pink-500"
  },
  {
    title: "التجديد والتطوير",
    content: "لا تدع الروتين يقتل العلاقة. جربا أشياء جديدة معاً، تعلما مهارة مشتركة، سافرا لمكان جديد. التجديد يحيي الشغف.",
    emoji: "🚀💫",
    color: "from-indigo-500 to-cyan-500"
  }
];

export default function Home() {
  const [currentTip, setCurrentTip] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const getRandomTip = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    const randomIndex = Math.floor(Math.random() * relationshipTips.length);
    setCurrentTip(randomIndex);
    setTimeout(() => setIsAnimating(false), 600);
  };

  const nextTip = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentTip((prev) => (prev + 1) % relationshipTips.length);
    setTimeout(() => setIsAnimating(false), 600);
  };

  const tip = relationshipTips[currentTip];

  const downloadAsImage = () => {
    // Create a temporary div with the video content
    const videoDiv = document.createElement('div');
    videoDiv.style.width = '1080px';
    videoDiv.style.height = '1920px';
    videoDiv.style.position = 'absolute';
    videoDiv.style.left = '-9999px';
    videoDiv.className = `bg-gradient-to-br ${tip.color}`;

    videoDiv.innerHTML = `
      <div style="width: 100%; height: 100%; display: flex; flex-direction: column; justify-content: center; align-items: center; padding: 80px; color: white; font-family: Arial, sans-serif; direction: rtl;">
        <div style="font-size: 120px; margin-bottom: 60px;">${tip.emoji}</div>
        <h1 style="font-size: 72px; font-weight: bold; margin-bottom: 60px; text-align: center;">${tip.title}</h1>
        <p style="font-size: 48px; line-height: 1.8; text-align: center; max-width: 900px;">${tip.content}</p>
      </div>
    `;

    document.body.appendChild(videoDiv);

    // Use html2canvas if available
    if (typeof window !== 'undefined' && (window as any).html2canvas) {
      (window as any).html2canvas(videoDiv, {
        scale: 2,
        useCORS: true,
        backgroundColor: null
      }).then((canvas: HTMLCanvasElement) => {
        const link = document.createElement('a');
        link.download = `love-tip-${currentTip + 1}.png`;
        link.href = canvas.toDataURL();
        link.click();
        document.body.removeChild(videoDiv);
      });
    } else {
      alert('يرجى تحميل html2canvas لتحويل المحتوى إلى صورة');
      document.body.removeChild(videoDiv);
    }
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-6">
      <div className="max-w-6xl w-full">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-bold text-white mb-4">
            مولد محتوى تيك توك
          </h1>
          <p className="text-xl text-white/90">
            نصائح يومية لعلاقات ناجحة ومليئة بالحب
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 items-start">
          {/* Video Preview */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 shadow-2xl"
          >
            <h2 className="text-2xl font-bold text-white mb-6 text-center">
              معاينة الفيديو
            </h2>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentTip}
                initial={{ opacity: 0, rotateY: 90 }}
                animate={{ opacity: 1, rotateY: 0 }}
                exit={{ opacity: 0, rotateY: -90 }}
                transition={{ duration: 0.6 }}
                className={`bg-gradient-to-br ${tip.color} rounded-2xl p-12 shadow-2xl aspect-[9/16] flex flex-col justify-center items-center text-white`}
              >
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.3, type: "spring", stiffness: 200 }}
                  className="text-8xl mb-8"
                >
                  {tip.emoji}
                </motion.div>

                <motion.h3
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="text-4xl font-bold mb-8 text-center"
                >
                  {tip.title}
                </motion.h3>

                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="text-2xl leading-relaxed text-center max-w-lg"
                >
                  {tip.content}
                </motion.p>
              </motion.div>
            </AnimatePresence>
          </motion.div>

          {/* Controls and Info */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="space-y-6"
          >
            <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 shadow-2xl">
              <h3 className="text-2xl font-bold text-white mb-6">
                التحكم في المحتوى
              </h3>

              <div className="space-y-4">
                <button
                  onClick={getRandomTip}
                  disabled={isAnimating}
                  className="w-full bg-white text-purple-600 hover:bg-purple-50 disabled:bg-gray-300 disabled:cursor-not-allowed font-bold py-4 px-6 rounded-xl transition-all duration-300 transform hover:scale-105 text-lg shadow-lg"
                >
                  🎲 نصيحة عشوائية
                </button>

                <button
                  onClick={nextTip}
                  disabled={isAnimating}
                  className="w-full bg-gradient-to-r from-pink-500 to-rose-500 text-white hover:from-pink-600 hover:to-rose-600 disabled:from-gray-400 disabled:to-gray-500 disabled:cursor-not-allowed font-bold py-4 px-6 rounded-xl transition-all duration-300 transform hover:scale-105 text-lg shadow-lg"
                >
                  ⬅️ النصيحة التالية
                </button>

                <button
                  onClick={downloadAsImage}
                  className="w-full bg-gradient-to-r from-green-500 to-emerald-500 text-white hover:from-green-600 hover:to-emerald-600 font-bold py-4 px-6 rounded-xl transition-all duration-300 transform hover:scale-105 text-lg shadow-lg"
                >
                  📥 حفظ كصورة
                </button>
              </div>

              <div className="mt-6 text-center">
                <span className="text-white/80 text-lg">
                  النصيحة {currentTip + 1} من {relationshipTips.length}
                </span>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-lg rounded-3xl p-8 shadow-2xl">
              <h3 className="text-2xl font-bold text-white mb-4">
                كيفية الاستخدام
              </h3>
              <ul className="space-y-3 text-white/90 text-lg">
                <li className="flex items-start">
                  <span className="ml-3 text-2xl">1️⃣</span>
                  <span>اختر نصيحة عشوائية أو انتقل للنصيحة التالية</span>
                </li>
                <li className="flex items-start">
                  <span className="ml-3 text-2xl">2️⃣</span>
                  <span>شاهد المعاينة وتأكد من المحتوى</span>
                </li>
                <li className="flex items-start">
                  <span className="ml-3 text-2xl">3️⃣</span>
                  <span>احفظ الصورة لاستخدامها في فيديو تيك توك</span>
                </li>
                <li className="flex items-start">
                  <span className="ml-3 text-2xl">4️⃣</span>
                  <span>أضف موسيقى مناسبة وانشر على تيك توك!</span>
                </li>
              </ul>
            </div>

            <div className="bg-gradient-to-r from-yellow-500/20 to-orange-500/20 backdrop-blur-lg rounded-3xl p-8 shadow-2xl border-2 border-yellow-400/50">
              <h3 className="text-2xl font-bold text-white mb-4">
                💡 نصائح للنشر
              </h3>
              <ul className="space-y-2 text-white/90">
                <li>✅ استخدم موسيقى رومانسية هادئة</li>
                <li>✅ أضف هاشتاغات: #علاقات #حب #نصائح</li>
                <li>✅ انشر في أوقات الذروة (8-10 مساءً)</li>
                <li>✅ تفاعل مع التعليقات بسرعة</li>
              </ul>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-12 text-center text-white/70"
        >
          <p className="text-lg">
            تم تصميم هذا المولد لمساعدتك في إنشاء محتوى قيّم وجذاب لجمهورك
          </p>
        </motion.div>
      </div>

      <script src="https://html2canvas.hertzen.com/dist/html2canvas.min.js"></script>
    </main>
  );
}

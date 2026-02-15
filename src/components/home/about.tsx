import { Heart, Users, Sparkles } from "lucide-react";

const values = [
  {
    icon: Users,
    title: "データ連携",
    description: "様々なデータを連携し、健康に関する情報を提供します。"
  },
  {
    icon: Sparkles,
    title: "テクノロジー",
    description: "AI/エージェントを活用し、健康に関する情報を提供します。"
  },
  {
    icon: Heart,
    title: "思いやりの心",
    description: "個人のニーズに合わせたサービスを提供し、健康である日常を送れるように情報提供します。"
  },
];

export default function HomeAbout() {
  return (
    <section className="w-full py-12 bg-gradient-to-b from-blue-50 to-white">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="mb-6 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            私たちのミッション
          </h2>
          <p className="mb-8 text-xl leading-relaxed text-gray-600">
            すべての人々が健やかで幸せな生活を送れる社会の実現を目指して。
            私たちは、運動を中心に健康に関する情報を提供しています。
            健康である日常を送れるように、様々な視点から情報提供を行っています。。
          </p>
        </div>
        <div className="grid gap-8 sm:grid-cols-1 lg:grid-cols-3">
          {values.map((value, index) => (
            <div
              key={index}
              className="flex flex-col items-center rounded-2xl bg-white p-6 text-center shadow-sm transition-all hover:shadow-md"
            >
              <div className="mb-4 rounded-full bg-blue-50 p-3">
                <value.icon className="h-6 w-6 text-blue-500" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-gray-900">
                {value.title}
              </h3>
              <p className="text-gray-600">
                {value.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
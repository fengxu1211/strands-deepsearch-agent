import { InputForm } from "./InputForm";
import { Progress } from "./ui/progress";

interface WelcomeScreenProps {
  handleSubmit: (
    submittedInputValue: string,
    effort: string,
    model: string,
    reportLanguage: string
  ) => void;
  onCancel: () => void;
  isLoading: boolean;
  currentProgress?: number;
  currentStatus?: string;
  onShowDeepSearch?: () => void;
}

export const WelcomeScreen: React.FC<WelcomeScreenProps> = ({
  handleSubmit,
  onCancel,
  isLoading,
  currentProgress = 0,
  currentStatus = "",
  onShowDeepSearch,
}) => (
  <div className="flex flex-col items-center justify-center text-center px-4 flex-1 w-full gap-4">
    <div>
      <h1 className="text-3xl md:text-4xl font-semibold text-neutral-100 mb-3">
        Welcome to Pre-Campaign Research Assistant
      </h1>
      <p className="text-2xl text-neutral-300 mb-3">
        欢迎来到广告投前调研助手
      </p>
      <p className="text-xl md:text-2xl text-neutral-400">
        你可以提交以下这些类型的任务
      </p>
      <ul className="text-left text-neutral-300 mt-4 space-y-3 max-w-2xl mx-auto px-4">
        <li>• <strong>竞品分析:</strong> 分析Nike在中国市场的广告投放策略，参考官网 https://www.nike.com/cn/ 了解品牌定位</li>
        <li>• <strong>消费者洞察:</strong> 调研25-35岁女性对美妆品牌的偏好，以完美日记 https://www.perfectdiary.com/ 为例</li>
        <li>• <strong>产品定位:</strong> 分析理想汽车MEGA在豪华MPV电动车市场的卖点，参考 https://www.lixiang.com/mega</li>
        <li>• <strong>媒体习惯:</strong> 研究Z世代用户在小红书和抖音的内容偏好，以元气森林 https://www.yuanqisenlin.com/ 营销为例</li>
        <li>• <strong>行业趋势:</strong> 分析AI编程工具发展趋势，以Kiro https://kiro.dev/ 为参考案例</li>
      </ul>
    </div>
    {/* Progress indicator when loading */}
    {isLoading && (
      <div className="w-full max-w-md space-y-3">
        <div className="text-sm text-neutral-300 font-medium">
          {currentStatus || "Processing your request..."}
        </div>
        <Progress value={currentProgress} className="w-full" />
        <div className="text-xs text-neutral-500">
          {currentProgress}% Complete
        </div>
      </div>
    )}

    <div className="w-full mt-4">
      <InputForm
        onSubmit={handleSubmit}
        isLoading={isLoading}
        onCancel={onCancel}
        hasHistory={false}
        currentProgress={currentProgress}
        currentStatus={currentStatus}
        // onShowDeepSearch={onShowDeepSearch}
      />
    </div>
  </div>
);

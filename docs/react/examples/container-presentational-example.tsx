type RunTripHomeViewModel = {
  title: string;
  helperText: string;
  actions: {
    runNearbyLabel: string;
    aiCourseLabel: string;
  };
};

type HomeScreenProps = {
  viewModel: RunTripHomeViewModel;
  onRunNearby: () => void;
  onCreateAICourse: () => void;
};

export function HomeScreenContainer() {
  const viewModel: RunTripHomeViewModel = {
    title: "오늘 어디를 뛰어볼까요?",
    helperText: "지금 위치나 목적지를 기준으로 러닝 코스를 추천해요",
    actions: {
      runNearbyLabel: "내 주변에서 뛰기",
      aiCourseLabel: "AI 코스 만들기",
    },
  };

  return (
    <HomeScreen
      viewModel={viewModel}
      onRunNearby={() => {
        console.log("run nearby");
      }}
      onCreateAICourse={() => {
        console.log("create ai course");
      }}
    />
  );
}

export function HomeScreen({
  viewModel,
  onRunNearby,
  onCreateAICourse,
}: HomeScreenProps) {
  return (
    <section>
      <h1>{viewModel.title}</h1>
      <p>{viewModel.helperText}</p>
      <div>
        <button type="button" onClick={onRunNearby}>
          {viewModel.actions.runNearbyLabel}
        </button>
        <button type="button" onClick={onCreateAICourse}>
          {viewModel.actions.aiCourseLabel}
        </button>
      </div>
    </section>
  );
}

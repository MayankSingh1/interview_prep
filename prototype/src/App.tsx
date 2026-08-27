import { Navigate, Route, Routes } from 'react-router-dom'
import { RequireAuth, Shell } from './components/Shell'
import { SignIn, Welcome } from './pages/Auth'
import {
  EvalAnswer,
  EvalComplete,
  EvalConcerns,
  EvalRadar,
  EvalReadiness,
  EvalRecommended,
  EvalTranscript,
  EvaluationLayout,
} from './pages/Evaluation'
import { SearchPage, NotificationsPage } from './pages/Extras'
import { Home } from './pages/Home'
import {
  CalendarPage,
  InterviewsHub,
  JdIntel,
  NewTarget,
  PlanEdit,
  PlanGenerate,
  PlanView,
  TargetDetail,
} from './pages/Interviews'
import { LiveInterview, TimeUp, Whiteboard } from './pages/Live'
import { Onboarding } from './pages/Onboarding'
import {
  Configure,
  Context,
  CustomPractice,
  ModePicker,
  PracticeHome,
  QuickPractice,
} from './pages/Practice'
import {
  Documents,
  Evidence,
  Permissions,
  ProfileHome,
  ProfileLayout,
  TargetRoles,
} from './pages/Profile'
import {
  History,
  ProgressOverview,
  ProgressRadar,
  ProgressRecommended,
  ProgressTrends,
  Weaknesses,
} from './pages/Progress'

export default function App() {
  return (
    <RequireAuth>
      <Routes>
        <Route path="/welcome" element={<Welcome />} />
        <Route path="/sign-in" element={<SignIn />} />
        <Route path="/onboarding/:step" element={<Onboarding />} />
        <Route path="/interview/live" element={<LiveInterview />} />
        <Route path="/interview/whiteboard" element={<Whiteboard />} />
        <Route path="/interview/time-up" element={<TimeUp />} />
        <Route element={<Shell />}>
          <Route path="/" element={<Home />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/notifications" element={<NotificationsPage />} />
          <Route path="/practice" element={<PracticeHome />} />
          <Route path="/practice/quick" element={<QuickPractice />} />
          <Route path="/practice/configure" element={<Configure />} />
          <Route path="/practice/context" element={<Context />} />
          <Route path="/practice/mode" element={<ModePicker />} />
          <Route path="/practice/custom" element={<CustomPractice />} />
          <Route path="/evaluation" element={<EvaluationLayout />}>
            <Route index element={<EvalComplete />} />
            <Route path="readiness" element={<EvalReadiness />} />
            <Route path="radar" element={<EvalRadar />} />
            <Route path="answers/:qid" element={<EvalAnswer />} />
            <Route path="concerns" element={<EvalConcerns />} />
            <Route path="recommended" element={<EvalRecommended />} />
            <Route path="transcript" element={<EvalTranscript />} />
          </Route>
          <Route path="/interviews" element={<InterviewsHub />} />
          <Route path="/interviews/new" element={<NewTarget />} />
          <Route path="/interviews/calendar" element={<CalendarPage />} />
          <Route path="/interviews/:id" element={<TargetDetail />} />
          <Route path="/interviews/:id/jd" element={<JdIntel />} />
          <Route path="/interviews/:id/plan" element={<PlanView />} />
          <Route path="/interviews/:id/plan/generate" element={<PlanGenerate />} />
          <Route path="/interviews/:id/plan/edit" element={<PlanEdit />} />
          <Route path="/progress" element={<ProgressOverview />} />
          <Route path="/progress/radar" element={<ProgressRadar />} />
          <Route path="/progress/trends" element={<ProgressTrends />} />
          <Route path="/progress/weaknesses" element={<Weaknesses />} />
          <Route path="/progress/recommended" element={<ProgressRecommended />} />
          <Route path="/progress/history" element={<History />} />
          <Route path="/profile" element={<ProfileLayout />}>
            <Route index element={<ProfileHome />} />
            <Route path="documents" element={<Documents />} />
            <Route path="evidence" element={<Evidence />} />
            <Route path="roles" element={<TargetRoles />} />
            <Route path="permissions" element={<Permissions />} />
          </Route>
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </RequireAuth>
  )
}

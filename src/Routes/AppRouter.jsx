import React from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { HomePage } from "../Pages/HomePage/HomePage";
import { Layout } from "../Layout/Layout";
import { LearnPage } from "../Pages/LearnPage/LearnPage";
import { ReferencePage } from "../Pages/ReferencePage/ReferencePage";
import { CommunityPages } from "../Pages/CommunityPage/CommunityPage";
import { BlogPage } from "../Pages/BlogPage/BlogPage";
import { Register } from "../Pages/RegistrationPages/RegisterPage/RegisterPage";
import { Login } from "../Pages/RegistrationPages/SignInPage/SignInPage";
import { Profile } from "../Pages/RegistrationPages/ProfilePage/ProfilePage";
import { QuickStart } from "../Pages/LearnPage/QuickStart/QuickStart";
import { TutorialTikTak } from "../Pages/LearnPage/QuickStart/TutorialTikTak/TutorialTikTak";
import { ThinkingInReact } from "../Pages/LearnPage/QuickStart/ThinkingInReact/ThinkingInReact";
import { InstallationPage } from "../Pages/LearnPage/InstallationPage/InstallationPage";
import { CreatingAReactApp } from "../Pages/LearnPage/InstallationPage/CreatingAReactApp/CreatingAReactApp";
import { BuildAReactAppFromScratch } from "../Pages/LearnPage/InstallationPage/BuildAReactAppFromScratch/BuildAReactAppFromScratch";
import { AddReacttoanExistingProject } from "../Pages/LearnPage/InstallationPage/AddReacttoanExistingProject/AddReacttoanExistingProject";
import { SetupPage } from "../Pages/LearnPage/SetupPage/SetupPage";
import { EditorSetup } from "../Pages/LearnPage/SetupPage/EditorSetup/EditorSetup";
import { UsingTypeScript } from "../Pages/LearnPage/SetupPage/UsingTypeScript/UsingTypeScript";
import { ReactDeveloperTools } from "../Pages/LearnPage/SetupPage/ReactDeveloperTools/ReactDeveloperTools";
import { ReactComplier } from "../Pages/LearnPage/ReactCompilerPage/ReactComplier";
import { Introduction } from "../Pages/LearnPage/ReactCompilerPage/Introduction/Introduction";
import { Installation } from "../Pages/LearnPage/ReactCompilerPage/Installation/Installation";
import { IncrementalAdoption } from "../Pages/LearnPage/ReactCompilerPage/IncrementalAdoption/IncrementalAdoption";
import { DebuggingAndTroubleshooting } from "../Pages/LearnPage/ReactCompilerPage/DebuggingAndTroubleshooting/DebuggingAndTroubleshooting";
import { Overview } from "../Pages/ReferencePage/OverviewPage/Overview";
import { Hooks } from "../Pages/ReferencePage/HooksPage/Hooks";
import { ComponentsPage } from "../Pages/ReferencePage/ComponentsPage/ComponentsPage";
import { Fragment } from "../Pages/ReferencePage/ComponentsPage/Fragment/Fragment";
import { Profiler } from "../Pages/ReferencePage/ComponentsPage/Profiler/Profiler";
import { StrictMode } from "../Pages/ReferencePage/ComponentsPage/StrictMode/StrictMode";
import { Suspense } from "../Pages/ReferencePage/ComponentsPage/Suspense/Suspense";
import { Activity } from "../Pages/ReferencePage/ComponentsPage/Activity/Activity";
import { ViewTransition } from "../Pages/ReferencePage/ComponentsPage/ViewTransition/ViewTransition";
import { APIsPage } from "../Pages/ReferencePage/APIsPage/APIsPage";
import { Act } from "../Pages/ReferencePage/APIsPage/Act/Act";

export function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route path="" element={<HomePage />} />
        <Route path="learn" element={<LearnPage />}>
          <Route index element={<Navigate to="quick-start" />} />

          {/* Quick Start */}
          <Route path="quick-start">
            <Route index element={<QuickStart />} />
            <Route path="tic-tac-toe" element={<TutorialTikTak />} />
            <Route path="thinking-in-react" element={<ThinkingInReact />} />
          </Route>

          {/* Installation */}
          <Route path="installation">
            <Route index element={<InstallationPage />} />
            <Route
              path="creating-a-react-app"
              element={<CreatingAReactApp />}
            />
            <Route
              path="build-a-react-app-from-scratch"
              element={<BuildAReactAppFromScratch />}
            />
            <Route
              path="add-React-to-an-existing-project"
              element={<AddReacttoanExistingProject />}
            />
          </Route>
          {/* Setup */}

          <Route path="setup">
            <Route index element={<SetupPage />} />
            <Route path="editor-setup" element={<EditorSetup />} />
            <Route path="using-typescript" element={<UsingTypeScript />} />
            <Route
              path="react-developer-tools"
              element={<ReactDeveloperTools />}
            />
          </Route>

          {/* React Compiler */}

          <Route path="react-complier">
            <Route index element={<ReactComplier />} />
            <Route path="introduction" element={<Introduction />} />
            <Route path="installation" element={<Installation />} />
            <Route
              path="incremental-adoption"
              element={<IncrementalAdoption />}
            />
            <Route
              path="debugging-and-troubleshooting"
              element={<DebuggingAndTroubleshooting />}
            />
          </Route>
        </Route>

        <Route path="reference" element={<ReferencePage />}>
          <Route index element={<Navigate to="overview" />} />
          <Route path="overview" element={<Overview />} />

          {/* Hooks */}

          <Route path="hooks">
            <Route index element={<Hooks />} />
          </Route>
          {/* Components */}
          <Route path="components">
            <Route index element={<ComponentsPage />} />
            <Route path="fragment" element={<Fragment />} />
            <Route path="profiler" element={<Profiler />} />
            <Route path="strict-mode" element={<StrictMode />} />
            <Route path="suspense" element={<Suspense />} />
            <Route path="activity" element={<Activity />} />
            <Route path="view-transition" element={<ViewTransition />} />
          </Route>

          {/* APIs */}
          <Route path="APIs">
            <Route index element={<APIsPage />} />
            <Route path="act" element={<Act />} />
          </Route>
        </Route>

        <Route path="community" element={<CommunityPages />} />
        <Route path="blog" element={<BlogPage />} />
        <Route path="register" element={<Register />} />
        <Route path="login" element={<Login />} />
        <Route path="profile" element={<Profile />} />
        <Route path="" element={<Navigate to="/register" />} />
      </Route>
    </Routes>
  );
}

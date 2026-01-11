import React from 'react';
import MoviePage from './pages/moviePage.tsx';
import MovieModal from './components/movieModal.tsx';
import MyPage from './pages/myPage.tsx';
import LoginPage from './pages/loginPage.tsx';
import SignupPage from './pages/signupPage.tsx';
import {BrowserRouter,Routes,Route} from 'react-router-dom';
import {QueryClient, QueryClientProvider} from '@tanstack/react-query';
import './App.css'

function App() {
  const queryClient=new QueryClient();
  return (
    <div className="min-h-screen w-full flex flex-col items-center">
      <QueryClientProvider client={queryClient}>
        <BrowserRouter>  
          <Routes>
            <Route path="/" element={<MoviePage />} />
            <Route path="/search" element={<MoviePage />} />
            <Route path="/mypage" element={<MyPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/signup" element={<SignupPage/>} />
          </Routes>
          <MovieModal/>
        </BrowserRouter>
      </QueryClientProvider>
    </div>
  )
}

export default App;

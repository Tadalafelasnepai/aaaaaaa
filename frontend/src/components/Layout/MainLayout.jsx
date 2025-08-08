import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Tv, Home, Brain, Monitor, Clock } from 'lucide-react';

const MainLayout = ({ children }) => {
  const location = useLocation();
  
  const getTabValue = (pathname) => {
    switch (pathname) {
      case '/': return 'home';
      case '/quiz': return 'quiz';
      case '/modelos': return 'modelos';
      case '/linha-do-tempo': return 'timeline';
      default: return 'home';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-gray-50 to-slate-100">
      <div className="container mx-auto px-4 py-6">
        <header className="mb-8 text-center">
          <div className="flex items-center justify-center gap-3 mb-4">
            <Tv className="w-12 h-12 text-slate-800" />
            <h1 className="text-4xl font-bold text-slate-800 tracking-tight">
              Evolução da Televisão
            </h1>
          </div>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto">
            Uma jornada através da história e evolução da televisão desde sua criação até os dias atuais
          </p>
        </header>

        <Tabs 
          value={getTabValue(location.pathname)} 
          className="w-full max-w-6xl mx-auto"
        >
          <TabsList className="grid w-full grid-cols-4 mb-8 bg-white shadow-lg rounded-xl border">
            <TabsTrigger 
              value="home" 
              asChild
              className="data-[state=active]:bg-slate-800 data-[state=active]:text-white transition-all duration-300"
            >
              <Link to="/" className="flex items-center gap-2 py-3">
                <Home className="w-4 h-4" />
                <span>Home</span>
              </Link>
            </TabsTrigger>
            <TabsTrigger 
              value="quiz" 
              asChild
              className="data-[state=active]:bg-slate-800 data-[state=active]:text-white transition-all duration-300"
            >
              <Link to="/quiz" className="flex items-center gap-2 py-3">
                <Brain className="w-4 h-4" />
                <span>Quiz</span>
              </Link>
            </TabsTrigger>
            <TabsTrigger 
              value="modelos" 
              asChild
              className="data-[state=active]:bg-slate-800 data-[state=active]:text-white transition-all duration-300"
            >
              <Link to="/modelos" className="flex items-center gap-2 py-3">
                <Monitor className="w-4 h-4" />
                <span>Modelos</span>
              </Link>
            </TabsTrigger>
            <TabsTrigger 
              value="timeline" 
              asChild
              className="data-[state=active]:bg-slate-800 data-[state=active]:text-white transition-all duration-300"
            >
              <Link to="/linha-do-tempo" className="flex items-center gap-2 py-3">
                <Clock className="w-4 h-4" />
                <span>Linha do Tempo</span>
              </Link>
            </TabsTrigger>
          </TabsList>

          <TabsContent value={getTabValue(location.pathname)} className="focus:outline-none">
            {children}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default MainLayout;
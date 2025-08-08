import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Brain } from 'lucide-react';

const Quiz = () => {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <Card className="shadow-xl border-0 bg-white max-w-md w-full">
        <CardHeader className="text-center">
          <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <Brain className="w-8 h-8 text-white" />
          </div>
          <CardTitle className="text-2xl text-slate-800">Quiz sobre Televisão</CardTitle>
        </CardHeader>
        <CardContent className="text-center">
          <p className="text-slate-600 leading-relaxed">
            Esta seção será desenvolvida pela equipe responsável pelo conteúdo educacional.
            Aqui serão incluídas perguntas e respostas sobre a evolução da televisão.
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

export default Quiz;
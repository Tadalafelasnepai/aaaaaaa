import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Clock } from 'lucide-react';

const Timeline = () => {
  return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <Card className="shadow-xl border-0 bg-white max-w-md w-full">
        <CardHeader className="text-center">
          <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <Clock className="w-8 h-8 text-white" />
          </div>
          <CardTitle className="text-2xl text-slate-800">Linha do Tempo</CardTitle>
        </CardHeader>
        <CardContent className="text-center">
          <p className="text-slate-600 leading-relaxed">
            Esta seção será desenvolvida pela equipe responsável pela cronologia.
            Aqui será incluída uma linha do tempo detalhada da evolução da televisão.
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

export default Timeline;
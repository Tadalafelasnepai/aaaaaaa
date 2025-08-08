import React from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Separator } from '../components/ui/separator';
import { tvHistoryData } from '../data/mock';
import { Calendar, MapPin, Zap, Tv2, Wifi, Smartphone } from 'lucide-react';

const Home = () => {
  const { creationYear, invention, timeline, technologies, impact } = tvHistoryData;

  return (
    <div className="space-y-8">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <Card className="border-0 shadow-2xl bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 text-white">
          <CardContent className="p-12">
            <div className="flex flex-col lg:flex-row items-center gap-8">
              <div className="flex-1 space-y-6">
                <div className="flex items-center gap-3 text-slate-300">
                  <Calendar className="w-5 h-5" />
                  <span className="text-lg font-medium">Criada em {creationYear}</span>
                </div>
                <h2 className="text-5xl font-bold leading-tight">
                  A Revolução que 
                  <span className="text-blue-400"> Transformou</span> o Mundo
                </h2>
                <p className="text-xl text-slate-300 leading-relaxed">
                  Desde sua invenção em 1927, a televisão revolucionou a forma como nos comunicamos, 
                  nos informamos e nos entretenemos, conectando pessoas ao redor do mundo.
                </p>
                <div className="flex flex-wrap gap-3">
                  <Badge variant="secondary" className="px-4 py-2 text-sm bg-blue-600 hover:bg-blue-700 text-white">
                    <MapPin className="w-4 h-4 mr-2" />
                    {invention.location}
                  </Badge>
                  <Badge variant="secondary" className="px-4 py-2 text-sm bg-slate-600 hover:bg-slate-700 text-white">
                    Inventor: {invention.inventor}
                  </Badge>
                </div>
              </div>
              <div className="flex-1">
                <img 
                  src="https://images.unsplash.com/photo-1509281373149-e957c6296406?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDk1NzZ8MHwxfHNlYXJjaHwxfHx0ZWxldmlzaW9ufGVufDB8fHx8MTc1NDYxMjAxNnww&ixlib=rb-4.1.0&q=85" 
                  alt="Televisão vintage" 
                  className="w-full h-80 object-cover rounded-2xl shadow-2xl"
                />
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Marco Histórico */}
      <section>
        <Card className="shadow-xl border-0 bg-white">
          <CardHeader>
            <CardTitle className="flex items-center gap-3 text-2xl text-slate-800">
              <Zap className="w-6 h-6 text-blue-600" />
              Marco Histórico da Invenção
            </CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="text-xl font-semibold text-slate-800">Primeira Transmissão</h3>
                <p className="text-slate-600 leading-relaxed">
                  Em {invention.firstTransmission}, Philo Taylor Farnsworth realizou a primeira 
                  demonstração pública de uma televisão totalmente eletrônica em São Francisco, 
                  transmitindo uma simples linha horizontal que marcou o início de uma nova era.
                </p>
                <div className="flex items-center gap-2 text-sm text-slate-500">
                  <Calendar className="w-4 h-4" />
                  <span>Marco fundador da televisão moderna</span>
                </div>
              </div>
              <img 
                src="https://images.unsplash.com/photo-1580247817119-c6cb496270a4?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2Mzl8MHwxfHNlYXJjaHw0fHx2aW50YWdlJTIwVFZ8ZW58MHx8fHwxNzU0NjEyMDM1fDA&ixlib=rb-4.1.0&q=85" 
                alt="TV vintage" 
                className="w-full h-48 object-cover rounded-xl"
              />
            </div>
          </CardContent>
        </Card>
      </section>

      {/* Principais Marcos */}
      <section>
        <h2 className="text-3xl font-bold text-slate-800 mb-6 text-center">Principais Marcos da Evolução</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {timeline.slice(0, 6).map((era, index) => (
            <Card key={index} className="shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-0 bg-white">
              <CardHeader className="pb-3">
                <Badge className="w-fit bg-slate-800 text-white hover:bg-slate-900">
                  {era.year}
                </Badge>
                <CardTitle className="text-lg text-slate-800">{era.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <img 
                  src={era.image} 
                  alt={era.title} 
                  className="w-full h-40 object-cover rounded-lg mb-4"
                />
                <CardDescription className="text-slate-600 leading-relaxed">
                  {era.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Tecnologias */}
      <section>
        <h2 className="text-3xl font-bold text-slate-800 mb-6 text-center">Tecnologias que Definiram Eras</h2>
        <div className="grid md:grid-cols-2 gap-6">
          {technologies.map((tech, index) => (
            <Card key={index} className="shadow-lg border-0 bg-white hover:shadow-xl transition-all duration-300">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="text-xl text-slate-800 flex items-center gap-2">
                    {index === 0 && <Tv2 className="w-5 h-5 text-slate-600" />}
                    {index === 1 && <Monitor className="w-5 h-5 text-blue-600" />}
                    {index === 2 && <Zap className="w-5 h-5 text-yellow-600" />}
                    {index === 3 && <Wifi className="w-5 h-5 text-green-600" />}
                    {tech.name}
                  </CardTitle>
                  <Badge variant="outline" className="text-xs">
                    {tech.period}
                  </Badge>
                </div>
                <CardDescription className="text-slate-600">
                  {tech.description}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <h4 className="font-medium text-slate-700">Características principais:</h4>
                  <ul className="space-y-1">
                    {tech.features.map((feature, idx) => (
                      <li key={idx} className="text-sm text-slate-600 flex items-center gap-2">
                        <div className="w-1.5 h-1.5 bg-blue-600 rounded-full"></div>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Impacto Social */}
      <section>
        <Card className="shadow-xl border-0 bg-gradient-to-r from-blue-50 to-slate-50">
          <CardHeader className="text-center">
            <CardTitle className="text-3xl text-slate-800 mb-4">Impacto da Televisão</CardTitle>
            <CardDescription className="text-lg text-slate-600">
              Como a televisão transformou a sociedade moderna
            </CardDescription>
          </CardHeader>
          <CardContent className="p-8">
            <div className="grid md:grid-cols-3 gap-8">
              <div className="text-center space-y-4">
                <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto">
                  <Smartphone className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-slate-800">Social</h3>
                <p className="text-slate-600 leading-relaxed">
                  {impact.social}
                </p>
              </div>
              <div className="text-center space-y-4">
                <div className="w-16 h-16 bg-slate-800 rounded-full flex items-center justify-center mx-auto">
                  <Tv2 className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-slate-800">Cultural</h3>
                <p className="text-slate-600 leading-relaxed">
                  {impact.cultural}
                </p>
              </div>
              <div className="text-center space-y-4">
                <div className="w-16 h-16 bg-green-600 rounded-full flex items-center justify-center mx-auto">
                  <Zap className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-slate-800">Tecnológico</h3>
                <p className="text-slate-600 leading-relaxed">
                  {impact.technological}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
};

export default Home;
import { useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { Users, BookOpen, Calendar, Zap } from "lucide-react";

export default function Home() {
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);

  if (user) {
    navigate(user.role === "DOCENTE" ? "/teacher" : "/courses");
    return null;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-600 to-blue-800">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Side */}
          <div className="text-white animate-fadeIn">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">
              Rolling into English
            </h1>
            <p className="text-xl text-blue-100 mb-8">
              Aprende inglés de forma interactiva con profesores certificados.
              Acceso a cursos, clases en vivo y actividades personalizadas.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={() => navigate("/login")}
                className="bg-white text-blue-600 px-8 py-3 rounded-lg font-bold hover:bg-blue-50 transition"
              >
                Iniciar sesión
              </button>
              <button
                onClick={() => navigate("/register")}
                className="border-2 border-white text-white px-8 py-3 rounded-lg font-bold hover:bg-blue-700 transition"
              >
                Registrarse gratis
              </button>
            </div>
          </div>

          {/* Right Side - Features */}
          <div className="grid grid-cols-1 gap-4">
            {[
              {
                icon: BookOpen,
                title: "Cursos completos",
                description: "Acceso a cursos estructurados",
              },
              {
                icon: Users,
                title: "Profesores en vivo",
                description: "Clases personalizadas",
              },
              {
                icon: Calendar,
                title: "Horarios flexibles",
                description: "Aprende a tu ritmo",
              },
              {
                icon: Zap,
                title: "Interactivo",
                description: "Actividades y ejercicios",
              },
            ].map((feature, idx) => (
              <div
                key={idx}
                className="bg-white bg-opacity-10 backdrop-blur-sm rounded-lg p-6 text-white hover:bg-opacity-20 transition"
              >
                <feature.icon size={32} className="mb-3" />
                <h3 className="font-bold text-lg">{feature.title}</h3>
                <p className="text-blue-100 text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-white bg-opacity-10 backdrop-blur-sm py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h2 className="text-3xl font-bold mb-4">
            ¿Listo para mejorar tu inglés?
          </h2>
          <p className="text-lg text-blue-100 mb-8 max-w-2xl mx-auto">
            Miles de estudiantes ya están aprendiendo con nosotros. Únete hoy y
            comienza tu viaje hacia la fluidez.
          </p>
          <button
            onClick={() => navigate("/register")}
            className="bg-white text-blue-600 px-8 py-3 rounded-lg font-bold hover:bg-blue-50 transition text-lg"
          >
            Comenzar ahora
          </button>
        </div>
      </section>
    </div>
  );
}

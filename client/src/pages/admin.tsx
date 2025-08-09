import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Calendar, Mail, Phone, Building, Users, DollarSign, Target, Lightbulb, Eye } from "lucide-react";
import { useState } from "react";

interface FormSubmission {
  id: string;
  buyerPersona: string;
  eventType: string;
  sectors: string[] | null;
  monthlyProjects: string;
  budget: string;
  activationTypes: string[];
  painPoints: string[];
  name: string;
  company: string;
  email: string;
  phone: string | null;
  preferredChannel: string;
  newsletter: string | null;
  aiIdeas: { ideas: Array<{ title: string; description: string; price: string; setup: string; kpis: string }> } | null;
  submittedAt: string;
}

export default function AdminPage() {
  const [selectedSubmission, setSelectedSubmission] = useState<FormSubmission | null>(null);

  const { data: submissions, isLoading } = useQuery({
    queryKey: ['/api/admin/submissions'],
    retry: false,
  });

  const { data: aiConfig } = useQuery({
    queryKey: ['/api/admin/ai-config'],
    retry: false,
  });

  if (isLoading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-white">Cargando datos...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl font-bold text-[#01e153] mb-2">MazeLab Admin</h1>
          <p className="text-gray-400">Panel de administración - Formularios enviados</p>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-gray-900/50 border border-[#01e153]/30 rounded-lg p-6">
            <div className="flex items-center gap-3">
              <Users className="w-8 h-8 text-[#01e153]" />
              <div>
                <p className="text-2xl font-bold text-white">{submissions?.length || 0}</p>
                <p className="text-sm text-gray-400">Total Formularios</p>
              </div>
            </div>
          </div>
          
          <div className="bg-gray-900/50 border border-[#01e153]/30 rounded-lg p-6">
            <div className="flex items-center gap-3">
              <Lightbulb className="w-8 h-8 text-[#01e153]" />
              <div>
                <p className="text-2xl font-bold text-white">
                  {submissions?.filter((s: FormSubmission) => s.aiIdeas).length || 0}
                </p>
                <p className="text-sm text-gray-400">Ideas IA Generadas</p>
              </div>
            </div>
          </div>

          <div className="bg-gray-900/50 border border-[#01e153]/30 rounded-lg p-6">
            <div className="flex items-center gap-3">
              <Calendar className="w-8 h-8 text-[#01e153]" />
              <div>
                <p className="text-2xl font-bold text-white">
                  {submissions?.filter((s: FormSubmission) => {
                    const today = new Date();
                    const submittedDate = new Date(s.submittedAt);
                    return submittedDate.toDateString() === today.toDateString();
                  }).length || 0}
                </p>
                <p className="text-sm text-gray-400">Hoy</p>
              </div>
            </div>
          </div>

          <div className="bg-gray-900/50 border border-[#01e153]/30 rounded-lg p-6">
            <div className="flex items-center gap-3">
              <DollarSign className="w-8 h-8 text-[#01e153]" />
              <div>
                <p className="text-2xl font-bold text-white">
                  {Math.round(submissions?.reduce((acc: number, s: FormSubmission) => {
                    const budget = parseInt(s.budget || "0") || 0;
                    return acc + budget;
                  }, 0) / 1000000) || 0}M
                </p>
                <p className="text-sm text-gray-400">CLP Potencial</p>
              </div>
            </div>
          </div>
        </div>

        {/* AI Configuration Section */}
        {aiConfig && (
          <div className="mb-8 bg-gray-900/50 border border-[#01e153]/30 rounded-lg p-6">
            <h2 className="text-xl font-bold text-[#01e153] mb-4">Configuración IA</h2>
            <div className="bg-gray-800/50 rounded-lg p-4">
              <h3 className="font-semibold text-white mb-2">Prompt Actual:</h3>
              <pre className="text-sm text-gray-300 whitespace-pre-wrap overflow-x-auto">
                {aiConfig.prompt}
              </pre>
            </div>
          </div>
        )}

        {/* Submissions Table */}
        <div className="bg-gray-900/50 border border-[#01e153]/30 rounded-lg overflow-hidden">
          <div className="p-6 border-b border-gray-700">
            <h2 className="text-xl font-bold text-white">Formularios Enviados</h2>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-800">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">Fecha</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">Contacto</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">Empresa</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">Presupuesto</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">IA Ideas</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase">Acciones</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-700">
                {submissions?.map((submission: FormSubmission) => (
                  <tr key={submission.id} className="hover:bg-gray-800/30">
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                      {new Date(submission.submittedAt).toLocaleDateString('es-CL')}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-white">{submission.name}</div>
                      <div className="text-sm text-gray-400">{submission.email}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                      {submission.company}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">
                      ${parseInt(submission.budget || "0").toLocaleString()} CLP
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {submission.aiIdeas ? (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
                          ✓ Generadas
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                          ✗ Sin IA
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <button
                        onClick={() => setSelectedSubmission(submission)}
                        className="text-[#01e153] hover:text-[#00ff5f] flex items-center gap-1"
                      >
                        <Eye className="w-4 h-4" />
                        Ver detalles
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Modal for submission details */}
        {selectedSubmission && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div className="bg-gray-900 rounded-lg p-6 max-w-4xl w-full max-h-[90vh] overflow-y-auto">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-[#01e153]">Detalles del Formulario</h2>
                <button
                  onClick={() => setSelectedSubmission(null)}
                  className="text-gray-400 hover:text-white"
                >
                  ✕
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Contact Info */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-white">Información de Contacto</h3>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center gap-2">
                      <Users className="w-4 h-4 text-[#01e153]" />
                      <span className="text-white">{selectedSubmission.name}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Building className="w-4 h-4 text-[#01e153]" />
                      <span className="text-white">{selectedSubmission.company}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-[#01e153]" />
                      <span className="text-white">{selectedSubmission.email}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="w-4 h-4 text-[#01e153]" />
                      <span className="text-white">{selectedSubmission.phone}</span>
                    </div>
                  </div>
                </div>

                {/* Business Info */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-white">Información del Negocio</h3>
                  <div className="space-y-2 text-sm">
                    <div><span className="text-gray-400">Buyer Persona:</span> <span className="text-white">{selectedSubmission.buyerPersona}</span></div>
                    <div><span className="text-gray-400">Tipo de Evento:</span> <span className="text-white">{selectedSubmission.eventType}</span></div>
                    <div><span className="text-gray-400">Sectores:</span> <span className="text-white">{selectedSubmission.sectors?.join(', ') || 'No especificado'}</span></div>
                    <div><span className="text-gray-400">Proyectos Mensuales:</span> <span className="text-white">{selectedSubmission.monthlyProjects}</span></div>
                    <div><span className="text-gray-400">Presupuesto:</span> <span className="text-white">${parseInt(selectedSubmission.budget || "0").toLocaleString()} CLP</span></div>
                  </div>
                </div>
              </div>

              {/* AI Ideas */}
              {selectedSubmission.aiIdeas && (
                <div className="mt-6">
                  <h3 className="text-lg font-semibold text-white mb-4">Ideas Generadas por IA</h3>
                  <div className="space-y-4">
                    {selectedSubmission.aiIdeas.ideas?.map((idea, index: number) => (
                      <div key={index} className="bg-gray-800 rounded-lg p-4">
                        <h4 className="font-semibold text-[#01e153] mb-2">Idea {index + 1}: {idea.title}</h4>
                        <p className="text-gray-300 mb-2">{idea.description}</p>
                        <div className="grid grid-cols-3 gap-4 text-sm">
                          <div><span className="text-gray-400">Precio:</span> <span className="text-white">{idea.price}</span></div>
                          <div><span className="text-gray-400">Setup:</span> <span className="text-white">{idea.setup}</span></div>
                          <div><span className="text-gray-400">KPIs:</span> <span className="text-white">{idea.kpis}</span></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
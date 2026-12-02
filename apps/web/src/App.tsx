import React, { useMemo, useState } from 'react';

type NavTab = 'dashboard' | 'packages' | 'workouts';
type StudentStatus = 'active' | 'overdue';

interface Student {
  id: string;
  name: string;
  planName: string;
  planValue: number;
  lastCheckin: string;
  status: StudentStatus;
  churnRisk: number;
}

interface MonthlyPackage {
  id: string;
  name: string;
  price: number;
  billingCycle: string;
  summary: string;
  featured?: boolean;
}

interface ExerciseItem {
  name: string;
  sets: string;
  reps: string;
  rest: string;
  notes?: string;
}

interface WorkoutRoutine {
  title: string;
  focus: string;
  exercises: ExerciseItem[];
}

const INITIAL_STUDENTS: Student[] = [
  {
    id: '1',
    name: 'Lucas Ferreira',
    planName: 'Mensal Studio',
    planValue: 180,
    lastCheckin: 'Hoje, 08:15',
    status: 'active',
    churnRisk: 14,
  },
  {
    id: '2',
    name: 'Mariana Costa',
    planName: 'Trimestral Pilates & Funcional',
    planValue: 220,
    lastCheckin: 'Há 9 dias',
    status: 'active',
    churnRisk: 82,
  },
  {
    id: '3',
    name: 'Rafael Mendes',
    planName: 'Mensal Musculação',
    planValue: 150,
    lastCheckin: 'Há 14 dias',
    status: 'overdue',
    churnRisk: 91,
  },
  {
    id: '4',
    name: 'Camila Rocha',
    planName: 'Recorrente Box / HIIT',
    planValue: 197,
    lastCheckin: 'Ontem, 18:40',
    status: 'active',
    churnRisk: 21,
  },
];

const MONTHLY_PACKAGES: MonthlyPackage[] = [
  {
    id: 'pkg-mensal',
    name: 'Mensal Studio',
    price: 180,
    billingCycle: '/mês • Pix ou Cartão',
    summary: 'Acesso livre às grades mensais, check-in digital e treino no app.',
  },
  {
    id: 'pkg-pro',
    name: 'Recorrente Box / HIIT',
    price: 197,
    billingCycle: '/mês • Cobrança automática',
    summary: 'Aulas ilimitadas, acompanhamento de performance e lembretes automáticos.',
    featured: true,
  },
  {
    id: 'pkg-combo',
    name: 'Trimestral Pilates & Funcional',
    price: 220,
    billingCycle: '/mês • Plano recorrente',
    summary: 'Turmas reduzidas, periodização personalizada e radar de frequência.',
  },
];

function buildAiWorkout(
  goal: string,
  level: string,
  daysPerWeek: number,
  restrictions: string
): WorkoutRoutine[] {
  const isBeginner = level === 'Iniciante';
  const setsLabel = isBeginner ? '3' : '4';
  const repsLabel =
    goal === 'Hipertrofia'
      ? '8–12'
      : goal === 'Emagrecimento / Condicionamento'
      ? '12–15'
      : '10–12';

  const safeLowerBack = restrictions.toLowerCase().includes('lombar');

  const treinoA: WorkoutRoutine = {
    title: 'Treino A — Inferiores & Core',
    focus: safeLowerBack
      ? 'Estabilidade articular, glúteos e quadríceps sem sobrecarga lombar'
      : 'Força de base, cadeia posterior e controle motor',
    exercises: [
      {
        name: safeLowerBack
          ? 'Leg Press 45° (amplitude controlada)'
          : 'Agachamento Livre ou Barra',
        sets: setsLabel,
        reps: repsLabel,
        rest: '75s',
        notes: safeLowerBack
          ? 'Manter lombar apoiada no encosto'
          : 'Manter tronco firme e joelhos alinhados',
      },
      {
        name: 'Mesa Flexora ou Cadeira Flexora',
        sets: setsLabel,
        reps: repsLabel,
        rest: '60s',
        notes: 'Controle de 3s na fase excêntrica',
      },
      {
        name: 'Elevação Pélvica na Máquina ou Banco',
        sets: setsLabel,
        reps: '10–12',
        rest: '60s',
      },
      {
        name: 'Prancha Isométrica Frontal',
        sets: '3',
        reps: '30–45s',
        rest: '45s',
      },
    ],
  };

  const treinoB: WorkoutRoutine = {
    title: 'Treino B — Superiores Empurrar / Puxar',
    focus: 'Postura, força de tronco e eficiência metabólica',
    exercises: [
      {
        name: 'Supino Inclinado com Halteres',
        sets: setsLabel,
        reps: repsLabel,
        rest: '60s',
      },
      {
        name: safeLowerBack
          ? 'Remada Articulada com Apoio no Peito'
          : 'Remada Curvada',
        sets: setsLabel,
        reps: repsLabel,
        rest: '60s',
        notes: safeLowerBack
          ? 'Apoio no peito reduz tensão na lombar'
          : undefined,
      },
      {
        name: 'Puxada Alta na Polia',
        sets: '3',
        reps: repsLabel,
        rest: '60s',
      },
      {
        name: 'Elevação Lateral com Halteres',
        sets: '3',
        reps: '12–15',
        rest: '45s',
      },
    ],
  };

  if (daysPerWeek <= 2) {
    return [treinoA, treinoB];
  }

  const treinoC: WorkoutRoutine = {
    title: 'Treino C — Metabólico & Mobilidade',
    focus: 'Condicionamento cardiorrespiratório e recuperação ativa',
    exercises: [
      {
        name: 'Circuito Funcional (Remo / Bike / Kettlebell)',
        sets: '4',
        reps: '40s on / 20s off',
        rest: '60s entre blocos',
      },
      {
        name: 'Passada / Afundo Estacionário',
        sets: '3',
        reps: '10 por perna',
        rest: '60s',
      },
      {
        name: 'Face Pull na Polia',
        sets: '3',
        reps: '15',
        rest: '45s',
      },
    ],
  };

  return [treinoA, treinoB, treinoC];
}

export function App() {
  const [activeTab, setActiveTab] = useState<NavTab>('dashboard');
  const [students, setStudents] = useState<Student[]>(INITIAL_STUDENTS);
  const [toast, setToast] = useState<string | null>(null);

  // Estado do fechamento de pacote mensal
  const [checkoutStudentId, setCheckoutStudentId] = useState<string>('3');
  const [checkoutPackageId, setCheckoutPackageId] = useState<string>('pkg-pro');
  const [paymentMethod, setPaymentMethod] = useState<string>('Pix Recorrente');

  // Estado do Estúdio de Treinos IA
  const [selectedStudentId, setSelectedStudentId] = useState<string>('2');
  const [goal, setGoal] = useState<string>('Hipertrofia');
  const [level, setLevel] = useState<string>('Intermediário');
  const [daysPerWeek, setDaysPerWeek] = useState<number>(3);
  const [restrictions, setRestrictions] = useState<string>(
    'Leve desconforto lombar'
  );
  const [generatedRoutines, setGeneratedRoutines] = useState<WorkoutRoutine[]>(
    () =>
      buildAiWorkout('Hipertrofia', 'Intermediário', 3, 'Leve desconforto lombar')
  );

  const activeStudentsCount = useMemo(
    () => students.filter((s) => s.status === 'active').length,
    [students]
  );

  const mrr = useMemo(
    () =>
      students
        .filter((s) => s.status === 'active')
        .reduce((acc, s) => acc + s.planValue, 0),
    [students]
  );

  const highRiskCount = useMemo(
    () => students.filter((s) => s.churnRisk >= 75).length,
    [students]
  );

  const overdueCount = useMemo(
    () => students.filter((s) => s.status === 'overdue').length,
    [students]
  );

  const handleRecoverStudent = (id: string, name: string) => {
    setStudents((prev) =>
      prev.map((student) =>
        student.id === id
          ? {
              ...student,
              status: 'active',
              churnRisk: 12,
              lastCheckin: 'Hoje (Reengajado via IA)',
            }
          : student
      )
    );
    setToast(
      `Automação executada para ${name}: cobrança Pix reconciliada, mensagem de retenção enviada e risco de evasão reduzido.`
    );
  };

  const handleCloseMonthlyPackage = (e: React.FormEvent) => {
    e.preventDefault();
    const pkg =
      MONTHLY_PACKAGES.find((item) => item.id === checkoutPackageId) ??
      MONTHLY_PACKAGES[0];
    const targetStudent = students.find((s) => s.id === checkoutStudentId);

    setStudents((prev) =>
      prev.map((student) =>
        student.id === checkoutStudentId
          ? {
              ...student,
              planName: pkg.name,
              planValue: pkg.price,
              status: 'active',
              churnRisk: 10,
              lastCheckin: 'Hoje (Pacote mensal ativado)',
            }
          : student
      )
    );

    setToast(
      `Pacote "${pkg.name}" (R$ ${pkg.price}/mês) fechado para ${
        targetStudent?.name ?? 'aluno'
      } via ${paymentMethod}. MRR atualizado na hora.`
    );
    setActiveTab('dashboard');
  };

  const handleGenerateWorkout = (e: React.FormEvent) => {
    e.preventDefault();
    const routines = buildAiWorkout(goal, level, daysPerWeek, restrictions);
    setGeneratedRoutines(routines);
    const student = students.find((s) => s.id === selectedStudentId);
    setToast(
      `Ficha gerada pela IA para ${student?.name ?? 'aluno'} (${goal} • ${daysPerWeek}x/semana).`
    );
  };

  const selectedStudent =
    students.find((s) => s.id === selectedStudentId) ?? students[0];

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div>
          <div className="brand">
            <div className="brand-badge">PF</div>
            <div>
              <div className="brand-title">PulseFit OS</div>
              <div className="brand-subtitle">Studios &amp; Academias</div>
            </div>
          </div>

          <nav className="nav-list" aria-label="Navegação principal">
            <button
              type="button"
              onClick={() => setActiveTab('dashboard')}
              className={`nav-btn ${
                activeTab === 'dashboard' ? 'active-emerald' : ''
              }`}
            >
              Dashboard &amp; Retenção
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('packages')}
              className={`nav-btn ${
                activeTab === 'packages' ? 'active-emerald' : ''
              }`}
            >
              Pacotes &amp; Mensais
            </button>
            <button
              type="button"
              onClick={() => setActiveTab('workouts')}
              className={`nav-btn ${
                activeTab === 'workouts' ? 'active-blue' : ''
              }`}
            >
              Estúdio de Treinos IA
            </button>
          </nav>
        </div>

        <div className="demo-box">
          <div className="demo-box-title">Demo Interativa (Estática)</div>
          <p className="demo-box-text">
            Dados simulados localmente para demonstração de fluxo SaaS, Pix
            recorrente e IA.
          </p>
        </div>
      </aside>

      <main className="main-content">
        <header className="page-header">
          <div>
            <span className="studio-pill">Studio IronBox • Unidade Centro</span>
            <h1 className="page-title">
              {activeTab === 'dashboard'
                ? 'Visão Geral de Receita & Retenção'
                : activeTab === 'packages'
                ? 'Pacotes Mensais & Fechamento'
                : 'Prescrição Inteligente de Treinos'}
            </h1>
          </div>

          <div className="header-actions">
            <button
              type="button"
              onClick={() => setActiveTab('packages')}
              className="btn-secondary"
            >
              Fechar Mensal
            </button>
            <button
              type="button"
              onClick={() =>
                setActiveTab(activeTab === 'workouts' ? 'dashboard' : 'workouts')
              }
              className="btn-primary"
            >
              {activeTab === 'workouts'
                ? 'Voltar ao Dashboard'
                : '+ Gerar Treino com IA'}
            </button>
          </div>
        </header>

        {toast && (
          <div className="toast-banner">
            <span>{toast}</span>
            <button
              type="button"
              onClick={() => setToast(null)}
              className="toast-close"
              aria-label="Fechar aviso"
            >
              Fechar
            </button>
          </div>
        )}

        {activeTab === 'dashboard' && (
          <>
            <section className="kpi-grid">
              <div className="kpi-card">
                <div className="kpi-label">MRR Simulado</div>
                <div className="kpi-value emerald">
                  R$ {mrr.toLocaleString('pt-BR')}
                </div>
                <div className="kpi-sub">
                  Baseado em {activeStudentsCount} alunos ativos
                </div>
              </div>

              <div className="kpi-card">
                <div className="kpi-label">Alunos Ativos</div>
                <div className="kpi-value white">
                  {activeStudentsCount} / {students.length}
                </div>
                <div className="kpi-sub emerald">Retenção saudável no mês</div>
              </div>

              <div className="kpi-card">
                <div className="kpi-label">Radar Anti-Churn</div>
                <div className="kpi-value amber">{highRiskCount} em risco</div>
                <div className="kpi-sub">
                  Score de evasão igual ou maior que 75%
                </div>
              </div>

              <div className="kpi-card">
                <div className="kpi-label">Inadimplência</div>
                <div className="kpi-value rose">
                  {overdueCount} pendente{overdueCount === 1 ? '' : 's'}
                </div>
                <div className="kpi-sub">Régua Pix + WhatsApp ativa</div>
              </div>
            </section>

            <section className="panel">
              <div className="panel-header">
                <div>
                  <h2 className="panel-title">
                    Alunos, Cobrança Recorrente e Risco de Evasão
                  </h2>
                  <p className="panel-subtitle">
                    Clique em &ldquo;Acionar IA + Pix&rdquo; para simular
                    recuperação automática e atualização de receita.
                  </p>
                </div>
              </div>

              <div>
                {students.map((student) => {
                  const needsAction =
                    student.churnRisk >= 75 || student.status === 'overdue';
                  return (
                    <div key={student.id} className="student-row">
                      <div>
                        <div className="student-top">
                          <span className="student-name">{student.name}</span>
                          <span className="plan-tag">
                            {student.planName} • R$ {student.planValue}/mês
                          </span>
                          <span
                            className={`status-badge ${
                              student.status === 'active' ? 'active' : 'overdue'
                            }`}
                          >
                            {student.status === 'active'
                              ? 'Em dia'
                              : 'Inadimplente'}
                          </span>
                        </div>
                        <div className="student-meta">
                          Último check-in: {student.lastCheckin} • Score de
                          risco: {student.churnRisk}%
                        </div>
                      </div>

                      <div>
                        {needsAction ? (
                          <button
                            type="button"
                            onClick={() =>
                              handleRecoverStudent(student.id, student.name)
                            }
                            className="btn-action"
                          >
                            Acionar IA + Pix
                          </button>
                        ) : (
                          <span className="muted-label">
                            Monitoramento normal
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          </>
        )}

        {activeTab === 'packages' && (
          <>
            <section className="packages-grid">
              {MONTHLY_PACKAGES.map((pkg) => (
                <div
                  key={pkg.id}
                  className={`package-card ${pkg.featured ? 'featured' : ''}`}
                >
                  <div>
                    <span className="studio-pill">Pacote Mensal</span>
                    <h2 className="panel-title">{pkg.name}</h2>
                    <div className="package-price">
                      R$ {pkg.price} <span>{pkg.billingCycle}</span>
                    </div>
                    <p className="package-desc">{pkg.summary}</p>
                  </div>

                  <button
                    type="button"
                    onClick={() => setCheckoutPackageId(pkg.id)}
                    className={
                      checkoutPackageId === pkg.id
                        ? 'btn-primary'
                        : 'btn-secondary'
                    }
                  >
                    {checkoutPackageId === pkg.id
                      ? 'Selecionado para fechar'
                      : 'Selecionar pacote'}
                  </button>
                </div>
              ))}
            </section>

            <section className="panel">
              <div className="panel-header">
                <div>
                  <h2 className="panel-title">
                    Fechar ou Renovar Pacote Mensal
                  </h2>
                  <p className="panel-subtitle">
                    Simule o fechamento de mensalidade para um aluno e veja o
                    MRR e o status atualizarem no dashboard.
                  </p>
                </div>
              </div>

              <div className="panel-body">
                <form onSubmit={handleCloseMonthlyPackage} className="checkout-form">
                  <div className="form-group">
                    <label className="field-label">Aluno</label>
                    <select
                      value={checkoutStudentId}
                      onChange={(e) => setCheckoutStudentId(e.target.value)}
                      className="field-control"
                    >
                      {students.map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.name} (Atual: {s.planName} • R$ {s.planValue})
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="field-label">Pacote Mensal</label>
                    <select
                      value={checkoutPackageId}
                      onChange={(e) => setCheckoutPackageId(e.target.value)}
                      className="field-control"
                    >
                      {MONTHLY_PACKAGES.map((pkg) => (
                        <option key={pkg.id} value={pkg.id}>
                          {pkg.name} — R$ {pkg.price}/mês
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label className="field-label">Cobrança</label>
                    <select
                      value={paymentMethod}
                      onChange={(e) => setPaymentMethod(e.target.value)}
                      className="field-control"
                    >
                      <option value="Pix Recorrente">Pix Recorrente</option>
                      <option value="Cartão de Crédito">Cartão de Crédito</option>
                    </select>
                  </div>

                  <button type="submit" className="btn-primary">
                    Confirmar Pacote
                  </button>
                </form>
              </div>
            </section>
          </>
        )}

        {activeTab === 'workouts' && (
          <section className="workout-grid">
            <form onSubmit={handleGenerateWorkout} className="form-card">
              <h2 className="panel-title">Parâmetros do Aluno para a IA</h2>

              <div className="form-group">
                <label className="field-label">Aluno</label>
                <select
                  value={selectedStudentId}
                  onChange={(e) => setSelectedStudentId(e.target.value)}
                  className="field-control"
                >
                  {students.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.name} ({s.planName})
                    </option>
                  ))}
                </select>
              </div>

              <div className="form-row-2">
                <div className="form-group">
                  <label className="field-label">Objetivo</label>
                  <select
                    value={goal}
                    onChange={(e) => setGoal(e.target.value)}
                    className="field-control"
                  >
                    <option value="Hipertrofia">Hipertrofia</option>
                    <option value="Emagrecimento / Condicionamento">
                      Emagrecimento / Condicionamento
                    </option>
                    <option value="Força e Saúde">Força e Saúde</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="field-label">Nível</label>
                  <select
                    value={level}
                    onChange={(e) => setLevel(e.target.value)}
                    className="field-control"
                  >
                    <option value="Iniciante">Iniciante</option>
                    <option value="Intermediário">Intermediário</option>
                    <option value="Avançado">Avançado</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label className="field-label">
                  Frequência Semanal: {daysPerWeek}x na semana
                </label>
                <input
                  type="range"
                  min={2}
                  max={5}
                  value={daysPerWeek}
                  onChange={(e) => setDaysPerWeek(Number(e.target.value))}
                />
              </div>

              <div className="form-group">
                <label className="field-label">
                  Restrições ou Observações Clínicas
                </label>
                <input
                  type="text"
                  value={restrictions}
                  onChange={(e) => setRestrictions(e.target.value)}
                  placeholder="Ex.: condromalácia, desconforto lombar..."
                  className="field-control"
                />
              </div>

              <button type="submit" className="btn-blue">
                Gerar Periodização com IA
              </button>
            </form>

            <div className="panel">
              <div className="panel-header">
                <div className="studio-pill">
                  Ficha Gerada • {goal} • {level}
                </div>
                <h2 className="panel-title">
                  Plano de {selectedStudent?.name}
                </h2>
              </div>

              <div className="panel-header">
                {generatedRoutines.map((routine) => (
                  <div key={routine.title} className="routine-card">
                    <div className="routine-title">{routine.title}</div>
                    <div className="routine-focus">{routine.focus}</div>
                    <ul className="exercise-list">
                      {routine.exercises.map((ex) => (
                        <li key={ex.name} className="exercise-item">
                          <div>
                            <span className="exercise-name">{ex.name}</span>
                            {ex.notes && (
                              <p className="exercise-note">{ex.notes}</p>
                            )}
                          </div>
                          <span className="exercise-spec">
                            {ex.sets} séries • {ex.reps} reps • Descanso {ex.rest}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

export default App;
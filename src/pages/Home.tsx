
import { useState, useEffect } from 'react';

import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonCard,
  IonCardContent,
  IonButton,
  IonIcon,
  IonBadge,
  IonModal,
  IonAlert,
  IonButtons,
  IonFooter,
  IonSegment,
  IonSegmentButton,
  IonLabel
} from '@ionic/react';

import {
  addOutline,
  timeOutline,
  checkmarkDoneOutline,
  clipboardOutline,
  closeOutline,
  homeOutline,
  listOutline,
  gridOutline
} from 'ionicons/icons';

import AddTask, { Task } from './AddTask';
import TaskList from './TaskList';

import './Home.css';

type Section = 'inicio' | 'tareas' | 'categorias';
type StatusFilter = 'todas' | 'pendientes' | 'completadas';

const Home: React.FC = () => {

  const [showAddTask, setShowAddTask] = useState(false);

  const [tasks, setTasks] = useState<Task[]>(() => {
    try {
      const savedTasks = localStorage.getItem('todo-tasks');
      return savedTasks ? JSON.parse(savedTasks) : [];
    } catch (error) {
      console.error(error);
      return [];
    }
  });

  const [activeSection, setActiveSection] =
    useState<Section>('inicio');

  const [statusFilter, setStatusFilter] =
    useState<StatusFilter>('todas');

  const [selectedCategory, setSelectedCategory] =
    useState<string>('Todas');

  const [selectedTask, setSelectedTask] =
    useState<Task | null>(null);

  const [taskToDelete, setTaskToDelete] =
    useState<Task | null>(null);

  const [showDeleteAlert, setShowDeleteAlert] =
    useState(false);

  // Guardar tareas
  useEffect(() => {
    localStorage.setItem('todo-tasks', JSON.stringify(tasks));
  }, [tasks]);

  // Contadores
  const pendingTasks = tasks.filter(
    task => !task.completed
  ).length;

  const completedTasks = tasks.filter(
    task => task.completed
  ).length;

  // Agregar tarea
  const addNewTask = (task: Task) => {
    setTasks(previous => [...previous, task]);
  };

  // Completar tarea
  const toggleTask = (id: number) => {
    setTasks(previous =>
      previous.map(task =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  // Eliminar tarea
  const deleteTask = () => {
    if (taskToDelete) {
      setTasks(previous =>
        previous.filter(task => task.id !== taskToDelete.id)
      );
    }

    setTaskToDelete(null);
    setShowDeleteAlert(false);
  };

  // Filtrar por estado y categoría
  const filteredTasks = tasks.filter(task => {

    const matchesStatus =
      statusFilter === 'todas' ||
      (statusFilter === 'pendientes' && !task.completed) ||
      (statusFilter === 'completadas' && task.completed);

    const matchesCategory =
      selectedCategory === 'Todas' ||
      task.type === selectedCategory;

    return matchesStatus && matchesCategory;
  });

  // Cambiar sección
  const changeSection = (section: Section) => {
    setActiveSection(section);
    setStatusFilter('todas');
    setSelectedCategory('Todas');
  };

  return (
    <IonPage>

      {/* Encabezado */}
      <IonHeader>
        <IonToolbar>
          <IonTitle>To-do-list</IonTitle>

          <IonButtons slot="end">
            <IonButton onClick={() => setShowAddTask(true)}>
              <IonIcon icon={addOutline} />
            </IonButton>
          </IonButtons>
        </IonToolbar>
      </IonHeader>

      <IonContent fullscreen className="home-content">

        <div className="dashboard-container">

          {/* INICIO */}
          {activeSection === 'inicio' && (
            <>
              <section className="welcome-section">

                <p className="welcome-subtitle">
                  ORGANIZA TU DÍA
                </p>

                <h1>¡Hola! 👋</h1>

                <p className="welcome-description">
                  Mantén tus actividades organizadas
                  y alcanza tus objetivos.
                </p>

              </section>

              <h2 className="section-title">
                Resumen de tareas
              </h2>

              <div className="stats-container">

                <IonCard className="stats-card pending-card">
                  <IonCardContent>
                    <IonIcon
                      icon={timeOutline}
                      className="stats-icon"
                    />

                    <h2>{pendingTasks}</h2>
                    <p>Pendientes</p>
                  </IonCardContent>
                </IonCard>

                <IonCard className="stats-card completed-card">
                  <IonCardContent>
                    <IonIcon
                      icon={checkmarkDoneOutline}
                      className="stats-icon"
                    />

                    <h2>{completedTasks}</h2>
                    <p>Completadas</p>
                  </IonCardContent>
                </IonCard>

              </div>

              <div className="recent-header">
                <h2 className="section-title">
                  Mis tareas
                </h2>

                <IonBadge color="primary">
                  {pendingTasks} pendientes
                </IonBadge>
              </div>

              {tasks.length > 0 ? (

                <TaskList
                  tasks={tasks.slice(0, 3)}
                  onToggle={toggleTask}
                  onDeleteRequest={(task) => {
                    setTaskToDelete(task);
                    setShowDeleteAlert(true);
                  }}
                  onSelect={setSelectedTask}
                />

              ) : (

                <IonCard className="empty-card">
                  <IonCardContent>
                    <IonIcon
                      icon={clipboardOutline}
                      className="empty-icon"
                    />

                    <h3>No tienes tareas todavía</h3>

                    <p>
                      Agrega tu primera tarea y comienza
                      a organizar tu día.
                    </p>
                  </IonCardContent>
                </IonCard>

              )}

              <IonButton
                expand="block"
                className="add-task-button"
                onClick={() => setShowAddTask(true)}
              >
                <IonIcon icon={addOutline} slot="start" />
                Agregar tarea
              </IonButton>
            </>
          )}

          {/* MIS TAREAS */}
          {activeSection === 'tareas' && (
            <>
              <h1 className="page-heading">
                Mis tareas
              </h1>

              <p className="welcome-description">
                Administra todas tus actividades.
              </p>

              <IonSegment
                value={statusFilter}
                onIonChange={e =>
                  setStatusFilter(e.detail.value as StatusFilter)
                }
                scrollable
              >
                <IonSegmentButton value="todas">
                  <IonLabel>Todas</IonLabel>
                </IonSegmentButton>

                <IonSegmentButton value="pendientes">
                  <IonLabel>Pendientes</IonLabel>
                </IonSegmentButton>

                <IonSegmentButton value="completadas">
                  <IonLabel>Completadas</IonLabel>
                </IonSegmentButton>
              </IonSegment>

              <div className="filter-count">
                {filteredTasks.length} tareas encontradas
              </div>

              <TaskList
                tasks={filteredTasks}
                onToggle={toggleTask}
                onDeleteRequest={(task) => {
                  setTaskToDelete(task);
                  setShowDeleteAlert(true);
                }}
                onSelect={setSelectedTask}
              />

              <IonButton
                expand="block"
                className="add-task-button"
                onClick={() => setShowAddTask(true)}
              >
                <IonIcon icon={addOutline} slot="start" />
                Agregar tarea
              </IonButton>
            </>
          )}

          {/* CATEGORÍAS */}
          {activeSection === 'categorias' && (
            <>
              <h1 className="page-heading">
                Categorías
              </h1>

              <p className="welcome-description">
                Organiza tus actividades por tipo.
              </p>

              <div className="category-buttons">

                {['Todas', 'Trabajo', 'Casa', 'Negocios'].map(category => (
                  <IonButton
                    key={category}
                    fill={
                      selectedCategory === category
                        ? 'solid'
                        : 'outline'
                    }
                    onClick={() => setSelectedCategory(category)}
                  >
                    {category}
                  </IonButton>
                ))}

              </div>

              <h2 className="section-title">
                {selectedCategory === 'Todas'
                  ? 'Todas las tareas'
                  : selectedCategory}
              </h2>

              <TaskList
                tasks={tasks.filter(task =>
                  selectedCategory === 'Todas' ||
                  task.type === selectedCategory
                )}
                onToggle={toggleTask}
                onDeleteRequest={(task) => {
                  setTaskToDelete(task);
                  setShowDeleteAlert(true);
                }}
                onSelect={setSelectedTask}
              />

            </>
          )}

        </div>

      </IonContent>

      {/* Navegación inferior */}
      <IonFooter className="bottom-navigation">
        <IonToolbar>

          <div className="navigation-buttons">

            <IonButton
              fill="clear"
              className={activeSection === 'inicio' ? 'nav-active' : 'nav-button'}
              onClick={() => changeSection('inicio')}
            >
              <IonIcon icon={homeOutline} />
              <IonLabel>Inicio</IonLabel>
            </IonButton>

            <IonButton
              fill="clear"
              className={activeSection === 'tareas' ? 'nav-active' : 'nav-button'}
              onClick={() => changeSection('tareas')}
            >
              <IonIcon icon={listOutline} />
              <IonLabel>Tareas</IonLabel>
            </IonButton>

            <IonButton
              fill="clear"
              className={activeSection === 'categorias' ? 'nav-active' : 'nav-button'}
              onClick={() => changeSection('categorias')}
            >
              <IonIcon icon={gridOutline} />
              <IonLabel>Categorías</IonLabel>
            </IonButton>

          </div>

        </IonToolbar>
      </IonFooter>

      {/* Agregar tarea */}
      <AddTask
        isOpen={showAddTask}
        onClose={() => setShowAddTask(false)}
        onSave={addNewTask}
      />

      {/* Detalles */}
      <IonModal
        isOpen={selectedTask !== null}
        onDidDismiss={() => setSelectedTask(null)}
      >
        <IonHeader>
          <IonToolbar>
            <IonTitle>Detalles de tarea</IonTitle>

            <IonButtons slot="end">
              <IonButton onClick={() => setSelectedTask(null)}>
                <IonIcon icon={closeOutline} />
              </IonButton>
            </IonButtons>
          </IonToolbar>
        </IonHeader>

        <IonContent className="home-content">
          {selectedTask && (
            <div className="dashboard-container">

              <h2>{selectedTask.title}</h2>

              <p className="welcome-description">
                {selectedTask.description}
              </p>

              <p>
                <strong>Categoría:</strong> {selectedTask.type}
              </p>

              <p>
                <strong>Estado:</strong>{' '}
                {selectedTask.completed
                  ? 'Completada'
                  : 'Pendiente'}
              </p>

              <IonButton
                expand="block"
                onClick={() => {
                  toggleTask(selectedTask.id);
                  setSelectedTask(null);
                }}
              >
                {selectedTask.completed
                  ? 'Marcar como pendiente'
                  : 'Marcar como completada'}
              </IonButton>

            </div>
          )}
        </IonContent>
      </IonModal>

      {/* Confirmación para eliminar */}
      <IonAlert
        isOpen={showDeleteAlert}
        header="Eliminar tarea"
        message={`¿Deseas eliminar "${taskToDelete?.title}"?`}
        buttons={[
          {
            text: 'Cancelar',
            role: 'cancel',
            handler: () => {
              setTaskToDelete(null);
            }
          },
          {
            text: 'Eliminar',
            role: 'destructive',
            handler: deleteTask
          }
        ]}
        onDidDismiss={() => setShowDeleteAlert(false)}
      />

    </IonPage>
  );
};

export default Home;

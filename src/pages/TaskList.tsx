
import {
  IonCard,
  IonCardContent,
  IonButton,
  IonIcon,
  IonCheckbox,
  IonBadge
} from '@ionic/react';

import {
  trashOutline,
  eyeOutline
} from 'ionicons/icons';

import { Task } from './AddTask';

import './TaskList.css';

interface TaskListProps {
  tasks: Task[];
  onToggle: (id: number) => void;
  onDeleteRequest: (task: Task) => void;
  onSelect: (task: Task) => void;
}

const TaskList: React.FC<TaskListProps> = ({
  tasks,
  onToggle,
  onDeleteRequest,
  onSelect
}) => {

  if (tasks.length === 0) {
    return (
      <IonCard className="empty-card">
        <IonCardContent>
          <h3>No tienes tareas todavía</h3>
          <p>Agrega una tarea para comenzar.</p>
        </IonCardContent>
      </IonCard>
    );
  }

  return (
    <div className="task-list">

      {tasks.map(task => (

        <IonCard className="task-card" key={task.id}>

          <IonCardContent>

            <div className="task-card-header">

              <IonCheckbox
                checked={task.completed}
                onIonChange={() => onToggle(task.id)}
              />

              <div className="task-info">

                <h3 className={task.completed ? 'task-completed' : ''}>
                  {task.title}
                </h3>

                <IonBadge color="primary">
                  {task.type}
                </IonBadge>

                <p className="task-status">
                  {task.completed ? 'Completada' : 'Pendiente'}
                </p>

              </div>

            </div>

            <div className="task-actions">

              <IonButton
                fill="clear"
                onClick={() => onSelect(task)}
              >
                <IonIcon icon={eyeOutline} slot="start" />
                Detalles
              </IonButton>

              <IonButton
                fill="clear"
                color="danger"
                onClick={() => onDeleteRequest(task)}
              >
                <IonIcon icon={trashOutline} slot="start" />
                Eliminar
              </IonButton>

            </div>

          </IonCardContent>

        </IonCard>

      ))}

    </div>
  );
};

export default TaskList;

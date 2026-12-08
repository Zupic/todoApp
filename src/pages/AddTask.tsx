
import {
  IonModal,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonButtons,
  IonButton,
  IonInput,
  IonTextarea,
  IonSelect,
  IonSelectOption,
  IonItem,
  IonLabel,
  IonIcon
} from '@ionic/react';

import { closeOutline } from 'ionicons/icons';
import { useState } from 'react';

import './AddTask.css';

export interface Task {
  id: number;
  title: string;
  description: string;
  type: string;
  completed: boolean;
}

interface AddTaskProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (task: Task) => void;
}

const AddTask: React.FC<AddTaskProps> = ({
  isOpen,
  onClose,
  onSave
}) => {

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [type, setType] = useState('');

  const saveTask = () => {

    if (!title.trim() || !description.trim() || !type) {
      alert('Por favor, completa todos los campos.');
      return;
    }

    const newTask: Task = {
      id: Date.now(),
      title: title.trim(),
      description: description.trim(),
      type: type,
      completed: false
    };

    onSave(newTask);

    setTitle('');
    setDescription('');
    setType('');

    onClose();
  };

  return (
    <IonModal
      isOpen={isOpen}
      onDidDismiss={onClose}
      className="add-task-modal"
    >

      <IonHeader>
        <IonToolbar>

          <IonTitle>Nueva tarea</IonTitle>

          <IonButtons slot="end">
            <IonButton onClick={onClose}>
              <IonIcon icon={closeOutline} />
            </IonButton>
          </IonButtons>

        </IonToolbar>
      </IonHeader>

      <IonContent className="add-task-content">

        <div className="form-container">

          <h2>Crear tarea</h2>

          <p className="form-description">
            Completa la información de tu nueva actividad.
          </p>

          {/* Nombre */}
          <IonLabel className="form-label">
            Nombre de la tarea
          </IonLabel>

          <IonItem className="form-item">
            <IonInput
              placeholder="Ej. Estudiar programación"
              value={title}
              onIonInput={(e) =>
                setTitle(e.detail.value ?? '')
              }
            />
          </IonItem>

          {/* Descripción */}
          <IonLabel className="form-label">
            Descripción
          </IonLabel>

          <IonItem className="form-item">
            <IonTextarea
              placeholder="Describe lo que necesitas realizar..."
              value={description}
              rows={4}
              autoGrow={true}
              onIonInput={(e) =>
                setDescription(e.detail.value ?? '')
              }
            />
          </IonItem>

          {/* Tipo */}
          <IonLabel className="form-label">
            Categoría
          </IonLabel>

          <IonItem className="form-item">
            <IonSelect
              placeholder="Selecciona un tipo"
              value={type}
              onIonChange={(e) =>
                setType(e.detail.value)
              }
            >
              <IonSelectOption value="Trabajo">
                Trabajo
              </IonSelectOption>

              <IonSelectOption value="Casa">
                Casa
              </IonSelectOption>

              <IonSelectOption value="Negocios">
                Negocios
              </IonSelectOption>

            </IonSelect>
          </IonItem>

          {/* Botones */}
          <div className="form-buttons">

            <IonButton
              expand="block"
              fill="outline"
              color="medium"
              onClick={onClose}
            >
              Cancelar
            </IonButton>

            <IonButton
              expand="block"
              onClick={saveTask}
            >
              Guardar tarea
            </IonButton>

          </div>

        </div>

      </IonContent>

    </IonModal>
  );
};

export default AddTask;

import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn } from "typeorm";
import { Project } from "./project.entity";

@Entity("project_files")
export class ProjectFile {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: "project_id" })
  projectId: number;

  @ManyToOne(() => Project, (project) => project.files)
  @JoinColumn({ name: "project_id" })
  project: Project;

  @Column({ name: "file_path", length: 500 })
  filePath: string;

  @Column({ name: "file_name", length: 255 })
  fileName: string;

  @Column({ type: "text", nullable: true })
  content: string;

  @Column({ name: "file_type", length: 50 })
  fileType: string;

  @Column({ name: "file_size", default: 0 })
  fileSize: number;

  @CreateDateColumn({ name: "created_at" })
  createdAt: Date;
}

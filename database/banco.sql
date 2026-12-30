drop database if exists clinica_medica;

create database clinica_medica;

use clinica_medica;

create table pacientes (
	id_paciente int primary key auto_increment,
    nome varchar(150) not null,
    cpf varchar(14) not null unique,
    telefone varchar(20) not null,
    email varchar(100) not null unique,
    data_nascimento date not null
);
  
create table medicos (
	id_medico int primary key auto_increment,
    nome varchar(150) not null,
    crm varchar(20) not null unique,
    especialidade varchar(80) not null,
    telefone varchar(20) not null
);

create table consultas (
	id_consulta int primary key auto_increment,
    data_consulta datetime not null,
    descricao text null,
    status_consulta enum('Agendada', 'Concluída', 'Cancelada') not null default 'Agendada',
    fk_id_pacientes int not null,
    fk_id_medicos int not null,
    foreign key(fk_id_medicos) references medicos(id_medico),
    foreign key(fk_id_pacientes) references pacientes(id_paciente),
    
    constraint fk_consulta_medico
		foreign key (fk_id_medicos) references medicos (id_medico)
        on delete restrict
        on update cascade,
        
	constraint fk_consulta_paciente
		foreign key (fk_id_pacientes) references pacientes (id_paciente)
        on delete restrict
        on update cascade
);
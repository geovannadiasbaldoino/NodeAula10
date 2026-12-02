create database cadastroDeUsuarios;
use cadastroDeUsuarios;

create table tb_usuarios(
    id int auto_increment primary key,
    nome varchar(100) not null,
    email varchar(100) not null unique,
    senha varchar(100) not null
);


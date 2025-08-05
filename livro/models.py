from django.db import models

# Create your models here.


class Livros(models.Model):
 autor = models.CharField(max_length=40) 
 titulo = models.CharField(max_length=100)
 exemplar = models.CharField(max_length=100)
 local = models.CharField(max_length=100)
 editora = models.CharField(max_length=100)
 ano_publi = models.CharField(max_length=12)
 forma_aquisi = models.CharField(max_length=30)
 emprestado = models.BooleanField(default=False)
 nome_emprestimo = models.CharField(max_length=40, blank=True, null=True)
 data_emprestimo = models.DateField(blank=True,null= True)
 data_devolucao = models.DateField(blank=True, null=True)
 tempo_duracao = models.DateField(blank=True, null=True)

 class Meta:
  verbose_name = 'Livro'

 def __str__(self):
  return self.titulo
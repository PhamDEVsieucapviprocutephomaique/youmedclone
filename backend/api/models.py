from django.db import models
from django.conf import settings
from django.contrib.auth.models import User

class Doctor(models.Model):
    user = models.OneToOneField(settings.AUTH_USER_MODEL, primary_key=True, on_delete=models.CASCADE)
    experience = models.PositiveIntegerField()
    position = models.CharField(max_length=100)
    description = models.TextField()
    service = models.CharField(max_length=255)
    image = models.ImageField(upload_to='doctors/')  
    address = models.CharField(max_length=200)

class Patient(models.Model):
    user = models.OneToOneField(settings.AUTH_USER_MODEL, primary_key=True, on_delete=models.CASCADE)
    job = models.CharField(max_length=100)
    cccd = models.CharField(max_length=20)  # căn cước công dân
    bhyt = models.CharField(max_length=20)  # bảo hiểm y tế

class Clinic(models.Model):
    user = models.OneToOneField(settings.AUTH_USER_MODEL, primary_key=True, on_delete=models.CASCADE)
    address = models.CharField(max_length=100)
    description = models.TextField()
    service = models.CharField(max_length=200)
    image = models.ImageField(upload_to='clinics/')

class Hospital(models.Model):
    user = models.OneToOneField(settings.AUTH_USER_MODEL, primary_key=True, on_delete=models.CASCADE)
    name = models.CharField(max_length=50)
    address = models.CharField(max_length=100)
    description = models.TextField()
    service = models.CharField(max_length=200)
    image = models.ImageField(upload_to='hospitals/')

class Specialty(models.Model):
    id = models.AutoField(primary_key=True)
    name = models.CharField(max_length=50)

class SpecialtyEntity(models.Model):
    entity = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    specialty = models.ForeignKey(Specialty, on_delete=models.CASCADE)
    
    class Meta:
        unique_together = ('entity', 'specialty')

class WorkingHour(models.Model):
    entity = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    date = models.DateField()
    start_time = models.TimeField()  
    end_time = models.TimeField()

class Booking(models.Model):
    STATUS_CHOICES = [
        ('pending', 'Pending'),
        ('confirmed', 'Confirmed'),
        ('completed', 'Completed'),
        ('cancelled', 'Cancelled'),
    ]
    
    PROVIDER_TYPES = [
        ('doctor', 'Doctor'),
        ('clinic', 'Clinic'),
        ('hospital', 'Hospital'),
    ]
    
    id = models.AutoField(primary_key=True)
    patient = models.ForeignKey(Patient, on_delete=models.CASCADE)
    provider = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.CASCADE)
    provider_type = models.CharField(max_length=10, choices=PROVIDER_TYPES)
    description = models.TextField()
    status = models.CharField(max_length=10, choices=STATUS_CHOICES, default='pending')
    diagnosis = models.TextField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)  
    updated_at = models.DateTimeField(auto_now=True)  
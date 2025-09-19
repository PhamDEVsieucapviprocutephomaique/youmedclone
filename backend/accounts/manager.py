from django.contrib.auth.models import BaseUserManager
from django.core.exceptions import ValidationError
from django.core.validators import validate_email
from django.utils.translation import gettext_lazy as _

class UserManager(BaseUserManager):
    def email_validator(self,email):
        try:
            validate_email(email)
        except ValidationError:
            raise ValueError(_("please enter a valid email address"))
    
    def create_user(self,email,password,**extra_fields):
        if email :
            email=self.normalize_email(email)
            self.email_validator(email)
        else:
            raise ValueError(_("an address email is required"))
        user=self.model(email=email,**extra_fields)
        user.set_password(password)
        user.save(using=self._db)
        return user
    
    def create_superuser(self,email,password,**extra_fields):
        extra_fields.setdefault('is_staff', True)  
        extra_fields.setdefault('is_superuser', True)
        extra_fields.setdefault('is_active', True)

        user=self.create_user(email,password,**extra_fields)
        user.save(using=self._db)
        return user
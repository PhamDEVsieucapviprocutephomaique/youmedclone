from rest_framework import serializers
from .models import User
from django.contrib.auth import authenticate

class UserRegisterSerializers(serializers.ModelSerializer):
    password=serializers.CharField(max_length=34,min_length=8,write_only=True)
    password2=serializers.CharField(max_length=34,min_length=8,write_only=True)

    class Meta:
        model=User
        fields=['email','password','password2']

    def validate(self, attrs):
        password=attrs.get('password','')
        password2=attrs.get('password2','')
        if password!=password2:
            raise serializers.ValidationError('password do not match')
        return super().validate(attrs)
    
class LoginSerializer(serializers.Serializer):
    email=serializers.EmailField()
    password=serializers.CharField()

    def validate(self,data):
        user = authenticate(username=data['email'], password=data['password'])
        if not user:
            raise serializers.ValidationError("Sai email hoặc mật khẩu")
        return user
    
class Userserializer(serializers.ModelSerializer):

    class Meta:
        model = User  
        fields = "__all__"


from django.shortcuts import render
from rest_framework.generics import GenericAPIView
from .serializers import UserRegisterSerializers,LoginSerializer,Userserializer
from rest_framework.response import Response
from rest_framework import status,views
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework.permissions import IsAuthenticated,IsAdminUser
from accounts.models import User

class RegisterUserview(GenericAPIView):
    serializer_class=UserRegisterSerializers

    def post(self,request):
        user_data=request.data
        serializers=self.serializer_class(data=user_data)
        if serializers.is_valid(raise_exception=True):
            serializers.save()
            user=serializers.data
            
            return Response({
                'data':user,
                'message':f"khong co thong bao chi het a =))"
            },status=status.HTTP_201_CREATED)
        return Response(serializers.errors,status=status.HTTP_400_BAD_REQUEST)
    
class LoginAPI(views.APIView):
    def post(self, request):
        serializer = LoginSerializer(data=request.data)
        if serializer.is_valid():
            user=serializer.validated_data
            refresh = RefreshToken.for_user(user)
            return Response({
                'access': str(refresh.access_token),
                'refresh': str(refresh),
                'userid': user.id 
            })
        return Response(serializer.errors, status=400)
class Userdetailapi(views.APIView):
    permission_classes = [IsAuthenticated]

    def get(self,request,id):
        try:
            user=User.objects.get(id=id)
        except User.DoesNotExist:
             return Response({"error": "User not found"}, status=status.HTTP_404_NOT_FOUND)
        serializer=Userserializer(user)
        return Response(serializer.data,status=status.HTTP_200_OK)




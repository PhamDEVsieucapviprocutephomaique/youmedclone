from django.urls import path
from. import views
from rest_framework_simplejwt.views import TokenRefreshView

urlpatterns = [
    path('register/',views.RegisterUserview.post , name='register'),
    path('login/',views.LoginAPI.as_view()),
    path('token/refresh/', TokenRefreshView.as_view()),
    path('users/<int:id>/',views.Userdetailapi.as_view(),name='user-detail')

]
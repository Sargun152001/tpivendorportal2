# Use Microsoft ASP.NET Core Runtime (change version if your DLL targets .NET 7/8)
FROM mcr.microsoft.com/dotnet/aspnet:6.0

# Set working directory inside container
WORKDIR /app

# Copy all published files into container
COPY . .

# Railway sets PORT, so configure ASP.NET to listen on it
ENV ASPNETCORE_URLS=http://+:$PORT

# Start the application (update DLL name if different)
ENTRYPOINT ["dotnet", "Alletec.Pfx.WebClient.dll"]

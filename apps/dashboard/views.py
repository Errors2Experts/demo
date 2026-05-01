from django.shortcuts import render
# Ensure the path includes 'apps.'
# from apps.admissions.models import Student 
# from apps.leads.models import Lead

def index(request):
    # Aggregating data for the cards
    # total_students = Student.objects.count()
    # total_leads = Lead.objects.count()
    
    # # Use a try-except or check if the status field exists in your developers' code
    # converted_leads = Lead.objects.filter(status='Converted').count()
    # pending_followups = Lead.objects.filter(status='Pending').count()

    # context = {
    #     'total_students': total_students,
    #     'total_leads': total_leads,
    #     'converted': converted_leads,
    #     'pending': pending_followups,
    # }
    return render(request, 'dashboard/index.html')
import { NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function POST(request: Request) {
  try {
    const body = await request.json();

    // In a real application, perform extensive validation here

    const registration = await prisma.registration.create({
      data: {
        camperFirstName: body.camperFirstName,
        camperMiddleName: body.camperMiddleName,
        camperLastName: body.camperLastName,
        gender: body.gender,
        currentSchool: body.currentSchool,
        grade: body.grade,
        birthdate: body.birthdate,
        age: body.age ? parseInt(body.age, 10) : null,
        addressStreet: body.addressStreet,
        addressCity: body.addressCity,
        addressState: body.addressState,
        addressZip: body.addressZip,
        shirtSize: body.shirtSize,

        reqBirthCert: body.reqBirthCert || false,
        reqParentId: body.reqParentId || false,
        reqPhysical: body.reqPhysical || false,

        weeksAttending: body.weeksAttending,
        
        personResponsibleForPayment: body.personResponsibleForPayment,
        personResponsiblePhone: body.personResponsiblePhone,

        p1FirstName: body.p1FirstName,
        p1MiddleName: body.p1MiddleName,
        p1LastName: body.p1LastName,
        p1AddressStreet: body.p1AddressStreet,
        p1AddressCity: body.p1AddressCity,
        p1AddressState: body.p1AddressState,
        p1AddressZip: body.p1AddressZip,
        p1Phone: body.p1Phone,
        p1CellPhone: body.p1CellPhone,
        p1Email: body.p1Email,
        p1Occupation: body.p1Occupation,
        p1Employer: body.p1Employer,

        p2FirstName: body.p2FirstName,
        p2MiddleName: body.p2MiddleName,
        p2LastName: body.p2LastName,
        p2AddressStreet: body.p2AddressStreet,
        p2AddressCity: body.p2AddressCity,
        p2AddressState: body.p2AddressState,
        p2AddressZip: body.p2AddressZip,
        p2Phone: body.p2Phone,
        p2CellPhone: body.p2CellPhone,
        p2Email: body.p2Email,
        p2Occupation: body.p2Occupation,
        p2Employer: body.p2Employer,

        em1FirstName: body.em1FirstName,
        em1MiddleName: body.em1MiddleName,
        em1LastName: body.em1LastName,
        em1Relationship: body.em1Relationship,
        em1CellPhone: body.em1CellPhone,

        em2FirstName: body.em2FirstName,
        em2MiddleName: body.em2MiddleName,
        em2LastName: body.em2LastName,
        em2Relationship: body.em2Relationship,
        em2CellPhone: body.em2CellPhone,

        medicalProblems: body.medicalProblems,
        paramedicNeeded: body.paramedicNeeded || false,
        foodAllergies: body.foodAllergies,
        medicationAllergies: body.medicationAllergies,
        specialDiet: body.specialDiet,

        insuranceCompany: body.insuranceCompany,
        policyNumber: body.policyNumber,
        physicianName: body.physicianName,
        physicianPhone: body.physicianPhone,

        regFeeInitials: body.regFeeInitials,
        tuitionInitials: body.tuitionInitials,
        photoInitials: body.photoInitials,
        liabilityInitials: body.liabilityInitials,

        signatureFirstName: body.signatureFirstName,
        signatureMiddleName: body.signatureMiddleName,
        signatureLastName: body.signatureLastName,
        signatureDate: body.signatureDate,

        // Mock SignNow tracking. You would normally call SignNow API here and log document ID.
        signNowDocumentId: 'mock-doc-' + Math.random().toString(36).substring(7),
        signNowStatus: 'pending',
      },
    });

    return NextResponse.json({ 
      success: true, 
      data: registration,
      message: 'Registration recorded successfully! Check your email for the SignNow document.' 
    });

  } catch (error) {
    console.error("Error saving registration:", error);
    return NextResponse.json(
      { success: false, error: 'Failed to save registration' },
      { status: 500 }
    );
  }
}

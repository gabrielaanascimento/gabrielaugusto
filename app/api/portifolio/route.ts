import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { prisma } from '@/lib/prisma';

function validateApiKey(request: NextRequest) {
    const apiKey = request.headers.get('x-api-key');
    const validKey = process.env.API_SECRET_KEY;
    return Boolean(validKey) && apiKey === validKey;
}

export async function POST(request: NextRequest) {
    if (!validateApiKey(request)) {
        return NextResponse.json(
            { error: 'Acesso negado. API Key inválida ou ausente.' },
            { status: 401 }
        );
    }

    try {
        const body = await request.json();
        const { type, ...data } = body;

        let createdRecord;

        switch (type) {
            case 'engineeringProject':
                createdRecord = await prisma.engineeringProject.create({ data });
                break;
            case 'scientificInitiation':
                createdRecord = await prisma.scientificInitiation.create({ data });
                break;
            case 'softwareProject':
                createdRecord = await prisma.softwareProject.create({ data });
                break;
            case 'navLink':
                createdRecord = await prisma.navLink.create({ data });
                break;
            case 'expertise':
                createdRecord = await prisma.expertise.create({ data });
                break;
            default:
                return NextResponse.json(
                    { error: 'Tipo de entidade inválido para criação.' },
                    { status: 400 }
                );
        }

        return NextResponse.json({ success: true, data: createdRecord }, { status: 201 });
    } catch (error) {
        console.error('Erro ao criar registro no Neon DB:', error);
        return NextResponse.json(
            { error: 'Erro interno ao criar o registro.' },
            { status: 500 }
        );
    }
}

export async function PUT(request: NextRequest) {
    if (!validateApiKey(request)) {
        return NextResponse.json(
            { error: 'Acesso negado. API Key inválida ou ausente.' },
            { status: 401 }
        );
    }

    try {
        const body = await request.json();
        const { type, id, ...data } = body;

        let updatedRecord;

        switch (type) {
            case 'about':
                updatedRecord = await prisma.aboutInfo.update({
                    where: { id },
                    data,
                });
                break;
            case 'navLink':
                updatedRecord = await prisma.navLink.update({
                    where: { id },
                    data,
                });
                break;
            case 'expertise':
                updatedRecord = await prisma.expertise.update({
                    where: { id },
                    data,
                });
                break;
            case 'engineeringProject':
                updatedRecord = await prisma.engineeringProject.update({
                    where: { id },
                    data,
                });
                break;
            case 'scientificInitiation':
                updatedRecord = await prisma.scientificInitiation.update({
                    where: { id },
                    data,
                });
                break;
            case 'softwareProject':
                updatedRecord = await prisma.softwareProject.update({
                    where: { id },
                    data,
                });
                break;
            case 'iot':
                updatedRecord = await prisma.ioTSection.update({
                    where: { id },
                    data,
                });
                break;
            default:
                return NextResponse.json(
                    { error: 'Tipo de entidade inválido para atualização.' },
                    { status: 400 }
                );
        }

        return NextResponse.json({ success: true, data: updatedRecord }, { status: 200 });

    } catch (error) {
        console.error('Erro ao atualizar dados no Neon DB:', error);
        return NextResponse.json(
            { error: 'Erro interno ao atualizar os dados.' },
            { status: 500 }
        );
    }
}

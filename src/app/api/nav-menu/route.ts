import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

const DATA_FILE = path.join(process.cwd(), "src", "data", "nav-menu.json");

interface NavMenuItem {
  id: number;
  label: string;
  label_ar: string;
  href: string;
  parent_id: number | null;
  sort_order: number;
  is_external: boolean;
  is_visible: boolean;
}

interface NavData {
  items: NavMenuItem[];
  nextId: number;
}

function readData(): NavData {
  const raw = fs.readFileSync(DATA_FILE, "utf-8");
  return JSON.parse(raw);
}

function writeData(data: NavData): void {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), "utf-8");
}

// GET: Fetch all nav menu items
export async function GET() {
  try {
    const data = readData();
    return NextResponse.json(data.items);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// POST: Create a new nav menu item
export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const data = readData();

    const newItem: NavMenuItem = {
      id: data.nextId,
      label: body.label || "",
      label_ar: body.label_ar || "",
      href: body.href || "#",
      parent_id: body.parent_id || null,
      sort_order: body.sort_order ?? data.items.filter(
        (i) => (body.parent_id ? i.parent_id === body.parent_id : !i.parent_id)
      ).length,
      is_external: body.is_external || false,
      is_visible: body.is_visible ?? true,
    };

    data.items.push(newItem);
    data.nextId++;
    writeData(data);

    return NextResponse.json(newItem);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// PUT: Update a nav menu item
export async function PUT(req: NextRequest) {
  try {
    const body = await req.json();
    const { id, ...updates } = body;

    if (!id) {
      return NextResponse.json({ error: "ID is required" }, { status: 400 });
    }

    const data = readData();
    const idx = data.items.findIndex((i) => i.id === id);

    if (idx === -1) {
      return NextResponse.json({ error: "Item not found" }, { status: 404 });
    }

    data.items[idx] = { ...data.items[idx], ...updates };
    writeData(data);

    return NextResponse.json(data.items[idx]);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// DELETE: Delete a nav menu item (and its children)
export async function DELETE(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const id = searchParams.get("id");

    if (!id) {
      return NextResponse.json({ error: "ID is required" }, { status: 400 });
    }

    const numId = parseInt(id);
    const data = readData();

    // Remove item and its children
    data.items = data.items.filter(
      (i) => i.id !== numId && i.parent_id !== numId
    );
    writeData(data);

    return NextResponse.json({ success: true });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

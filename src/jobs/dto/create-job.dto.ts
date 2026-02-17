export class CreateJobDto {
    pickupLocation: string;
    destination: string;
    // Optional initial load description?
    loadDescription?: string;
    loadWeight?: number;
}

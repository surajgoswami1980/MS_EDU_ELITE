import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { VersionControl } from '../common/guards/version.entity';

@Module({
  imports: [TypeOrmModule.forFeature([VersionControl])],
  exports: [TypeOrmModule], // allows any module to inject VersionControlRepository
})
export class CommonModule {}

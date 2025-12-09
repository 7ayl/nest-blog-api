import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Post,
  Put,
} from '@nestjs/common';
import { ApiOperation, ApiProperty, ApiTags } from '@nestjs/swagger';
import { PostModel } from './post.model';
import { IsNotEmpty } from 'class-validator';

class CreateOrUpdatePostDto {
  @ApiProperty({ description: '帖子标题', example: '帖子标题1️' })
  // eslint-disable-next-line @typescript-eslint/no-unsafe-call
  @IsNotEmpty({ message: '请填写标题' })
  title: string;
  @ApiProperty({ description: '帖子内容', example: '帖子内容1' })
  // eslint-disable-next-line @typescript-eslint/no-unsafe-call
  @IsNotEmpty({ message: '请填写标题' })
  content: string;
}

@Controller('posts')
@ApiTags('帖子列表')
export class PostsController {
  @Get()
  @ApiOperation({ summary: '帖子列表' })
  async index() {
    return await PostModel.find();
  }

  @Post()
  @ApiOperation({ summary: '创建博客' })
  async create(@Body() CreatePostDto: CreateOrUpdatePostDto) {
    await PostModel.create(CreatePostDto);
    return {
      success: true,
    };
  }

  @Get(':id')
  @ApiOperation({ summary: '帖子详情' })
  async detail(@Param('id') id: string) {
    return await PostModel.findById(id);
  }

  @Put(':id')
  @ApiOperation({ summary: '编辑帖子' })
  async update(
    @Param('id') id: string,
    @Body() UpdatePostDto: CreateOrUpdatePostDto,
  ) {
    await PostModel.findByIdAndUpdate(id, UpdatePostDto);
    return {
      success: true,
      message: `帖子${id}更新啦`,
      UpdatePostDto,
    };
  }

  @Delete(':id')
  @ApiOperation({ summary: '删除帖子' })
  async remove(@Param('id') id: string) {
    await PostModel.findByIdAndDelete(id);
    return {
      success: true,
      message: `帖子${id}被删除了`,
    };
  }
}

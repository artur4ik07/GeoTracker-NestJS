/*
   Licensed to the Apache Software Foundation (ASF) under one or more
   contributor license agreements.  See the NOTICE file distributed with
   this work for additional information regarding copyright ownership.
   The ASF licenses this file to You under the Apache License, Version 2.0
   (the "License"); you may not use this file except in compliance with
   the License.  You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/
$(document).ready(function() {

    $(".click-title").mouseenter( function(    e){
        e.preventDefault();
        this.style.cursor="pointer";
    });
    $(".click-title").mousedown( function(event){
        event.preventDefault();
    });

    // Ugly code while this script is shared among several pages
    try{
        refreshHitsPerSecond(true);
    } catch(e){}
    try{
        refreshResponseTimeOverTime(true);
    } catch(e){}
    try{
        refreshResponseTimePercentiles();
    } catch(e){}
});


var responseTimePercentilesInfos = {
        data: {"result": {"minY": 39.0, "minX": 0.0, "maxY": 1852.0, "series": [{"data": [[0.0, 39.0], [0.1, 102.0], [0.2, 127.0], [0.3, 137.0], [0.4, 150.0], [0.5, 159.0], [0.6, 171.0], [0.7, 175.0], [0.8, 187.0], [0.9, 193.0], [1.0, 201.0], [1.1, 208.0], [1.2, 217.0], [1.3, 223.0], [1.4, 240.0], [1.5, 258.0], [1.6, 278.0], [1.7, 298.0], [1.8, 314.0], [1.9, 332.0], [2.0, 349.0], [2.1, 361.0], [2.2, 367.0], [2.3, 374.0], [2.4, 380.0], [2.5, 384.0], [2.6, 388.0], [2.7, 393.0], [2.8, 398.0], [2.9, 399.0], [3.0, 402.0], [3.1, 405.0], [3.2, 406.0], [3.3, 408.0], [3.4, 410.0], [3.5, 411.0], [3.6, 412.0], [3.7, 414.0], [3.8, 416.0], [3.9, 417.0], [4.0, 420.0], [4.1, 422.0], [4.2, 425.0], [4.3, 427.0], [4.4, 428.0], [4.5, 430.0], [4.6, 431.0], [4.7, 433.0], [4.8, 435.0], [4.9, 437.0], [5.0, 438.0], [5.1, 439.0], [5.2, 441.0], [5.3, 441.0], [5.4, 443.0], [5.5, 445.0], [5.6, 447.0], [5.7, 447.0], [5.8, 449.0], [5.9, 449.0], [6.0, 450.0], [6.1, 452.0], [6.2, 453.0], [6.3, 454.0], [6.4, 454.0], [6.5, 455.0], [6.6, 456.0], [6.7, 457.0], [6.8, 458.0], [6.9, 459.0], [7.0, 460.0], [7.1, 461.0], [7.2, 463.0], [7.3, 464.0], [7.4, 465.0], [7.5, 466.0], [7.6, 468.0], [7.7, 468.0], [7.8, 469.0], [7.9, 470.0], [8.0, 471.0], [8.1, 472.0], [8.2, 472.0], [8.3, 473.0], [8.4, 475.0], [8.5, 476.0], [8.6, 476.0], [8.7, 477.0], [8.8, 477.0], [8.9, 479.0], [9.0, 480.0], [9.1, 482.0], [9.2, 483.0], [9.3, 485.0], [9.4, 486.0], [9.5, 487.0], [9.6, 488.0], [9.7, 488.0], [9.8, 489.0], [9.9, 489.0], [10.0, 490.0], [10.1, 490.0], [10.2, 491.0], [10.3, 492.0], [10.4, 493.0], [10.5, 493.0], [10.6, 494.0], [10.7, 495.0], [10.8, 496.0], [10.9, 496.0], [11.0, 497.0], [11.1, 498.0], [11.2, 499.0], [11.3, 499.0], [11.4, 500.0], [11.5, 501.0], [11.6, 502.0], [11.7, 502.0], [11.8, 503.0], [11.9, 503.0], [12.0, 504.0], [12.1, 505.0], [12.2, 505.0], [12.3, 506.0], [12.4, 507.0], [12.5, 507.0], [12.6, 508.0], [12.7, 508.0], [12.8, 509.0], [12.9, 510.0], [13.0, 510.0], [13.1, 510.0], [13.2, 511.0], [13.3, 511.0], [13.4, 512.0], [13.5, 513.0], [13.6, 513.0], [13.7, 514.0], [13.8, 514.0], [13.9, 515.0], [14.0, 516.0], [14.1, 516.0], [14.2, 517.0], [14.3, 518.0], [14.4, 518.0], [14.5, 519.0], [14.6, 519.0], [14.7, 519.0], [14.8, 520.0], [14.9, 520.0], [15.0, 521.0], [15.1, 521.0], [15.2, 522.0], [15.3, 523.0], [15.4, 523.0], [15.5, 524.0], [15.6, 525.0], [15.7, 525.0], [15.8, 526.0], [15.9, 527.0], [16.0, 528.0], [16.1, 529.0], [16.2, 529.0], [16.3, 530.0], [16.4, 530.0], [16.5, 531.0], [16.6, 531.0], [16.7, 532.0], [16.8, 533.0], [16.9, 533.0], [17.0, 534.0], [17.1, 534.0], [17.2, 535.0], [17.3, 535.0], [17.4, 536.0], [17.5, 536.0], [17.6, 537.0], [17.7, 537.0], [17.8, 538.0], [17.9, 538.0], [18.0, 539.0], [18.1, 540.0], [18.2, 540.0], [18.3, 541.0], [18.4, 541.0], [18.5, 542.0], [18.6, 543.0], [18.7, 543.0], [18.8, 543.0], [18.9, 544.0], [19.0, 545.0], [19.1, 545.0], [19.2, 545.0], [19.3, 546.0], [19.4, 547.0], [19.5, 547.0], [19.6, 548.0], [19.7, 548.0], [19.8, 549.0], [19.9, 550.0], [20.0, 550.0], [20.1, 550.0], [20.2, 551.0], [20.3, 551.0], [20.4, 552.0], [20.5, 552.0], [20.6, 553.0], [20.7, 553.0], [20.8, 554.0], [20.9, 555.0], [21.0, 555.0], [21.1, 556.0], [21.2, 556.0], [21.3, 557.0], [21.4, 557.0], [21.5, 558.0], [21.6, 558.0], [21.7, 559.0], [21.8, 559.0], [21.9, 560.0], [22.0, 560.0], [22.1, 560.0], [22.2, 561.0], [22.3, 562.0], [22.4, 562.0], [22.5, 562.0], [22.6, 563.0], [22.7, 563.0], [22.8, 564.0], [22.9, 564.0], [23.0, 565.0], [23.1, 565.0], [23.2, 565.0], [23.3, 566.0], [23.4, 567.0], [23.5, 567.0], [23.6, 567.0], [23.7, 568.0], [23.8, 568.0], [23.9, 568.0], [24.0, 569.0], [24.1, 569.0], [24.2, 569.0], [24.3, 570.0], [24.4, 570.0], [24.5, 571.0], [24.6, 571.0], [24.7, 572.0], [24.8, 572.0], [24.9, 572.0], [25.0, 573.0], [25.1, 573.0], [25.2, 574.0], [25.3, 575.0], [25.4, 575.0], [25.5, 577.0], [25.6, 577.0], [25.7, 578.0], [25.8, 578.0], [25.9, 579.0], [26.0, 579.0], [26.1, 580.0], [26.2, 580.0], [26.3, 581.0], [26.4, 581.0], [26.5, 582.0], [26.6, 582.0], [26.7, 583.0], [26.8, 583.0], [26.9, 584.0], [27.0, 584.0], [27.1, 585.0], [27.2, 585.0], [27.3, 586.0], [27.4, 587.0], [27.5, 587.0], [27.6, 588.0], [27.7, 589.0], [27.8, 590.0], [27.9, 591.0], [28.0, 591.0], [28.1, 592.0], [28.2, 592.0], [28.3, 593.0], [28.4, 594.0], [28.5, 595.0], [28.6, 595.0], [28.7, 596.0], [28.8, 597.0], [28.9, 597.0], [29.0, 598.0], [29.1, 598.0], [29.2, 599.0], [29.3, 600.0], [29.4, 600.0], [29.5, 601.0], [29.6, 602.0], [29.7, 603.0], [29.8, 603.0], [29.9, 604.0], [30.0, 604.0], [30.1, 604.0], [30.2, 605.0], [30.3, 605.0], [30.4, 606.0], [30.5, 607.0], [30.6, 608.0], [30.7, 608.0], [30.8, 608.0], [30.9, 609.0], [31.0, 610.0], [31.1, 610.0], [31.2, 611.0], [31.3, 612.0], [31.4, 612.0], [31.5, 613.0], [31.6, 614.0], [31.7, 615.0], [31.8, 615.0], [31.9, 616.0], [32.0, 616.0], [32.1, 617.0], [32.2, 617.0], [32.3, 617.0], [32.4, 617.0], [32.5, 618.0], [32.6, 619.0], [32.7, 619.0], [32.8, 620.0], [32.9, 620.0], [33.0, 621.0], [33.1, 621.0], [33.2, 622.0], [33.3, 622.0], [33.4, 623.0], [33.5, 623.0], [33.6, 623.0], [33.7, 624.0], [33.8, 624.0], [33.9, 625.0], [34.0, 625.0], [34.1, 625.0], [34.2, 625.0], [34.3, 626.0], [34.4, 626.0], [34.5, 627.0], [34.6, 627.0], [34.7, 628.0], [34.8, 628.0], [34.9, 629.0], [35.0, 629.0], [35.1, 630.0], [35.2, 630.0], [35.3, 631.0], [35.4, 631.0], [35.5, 632.0], [35.6, 633.0], [35.7, 633.0], [35.8, 634.0], [35.9, 634.0], [36.0, 635.0], [36.1, 635.0], [36.2, 636.0], [36.3, 636.0], [36.4, 637.0], [36.5, 637.0], [36.6, 638.0], [36.7, 638.0], [36.8, 639.0], [36.9, 639.0], [37.0, 639.0], [37.1, 640.0], [37.2, 641.0], [37.3, 641.0], [37.4, 642.0], [37.5, 642.0], [37.6, 643.0], [37.7, 643.0], [37.8, 643.0], [37.9, 644.0], [38.0, 645.0], [38.1, 645.0], [38.2, 645.0], [38.3, 646.0], [38.4, 646.0], [38.5, 647.0], [38.6, 647.0], [38.7, 647.0], [38.8, 648.0], [38.9, 649.0], [39.0, 649.0], [39.1, 649.0], [39.2, 649.0], [39.3, 650.0], [39.4, 651.0], [39.5, 651.0], [39.6, 651.0], [39.7, 652.0], [39.8, 652.0], [39.9, 653.0], [40.0, 654.0], [40.1, 654.0], [40.2, 655.0], [40.3, 655.0], [40.4, 656.0], [40.5, 657.0], [40.6, 657.0], [40.7, 658.0], [40.8, 658.0], [40.9, 658.0], [41.0, 659.0], [41.1, 660.0], [41.2, 660.0], [41.3, 660.0], [41.4, 661.0], [41.5, 661.0], [41.6, 662.0], [41.7, 663.0], [41.8, 663.0], [41.9, 663.0], [42.0, 664.0], [42.1, 664.0], [42.2, 665.0], [42.3, 665.0], [42.4, 666.0], [42.5, 666.0], [42.6, 667.0], [42.7, 667.0], [42.8, 668.0], [42.9, 668.0], [43.0, 668.0], [43.1, 669.0], [43.2, 669.0], [43.3, 670.0], [43.4, 670.0], [43.5, 671.0], [43.6, 672.0], [43.7, 672.0], [43.8, 673.0], [43.9, 673.0], [44.0, 673.0], [44.1, 674.0], [44.2, 674.0], [44.3, 675.0], [44.4, 675.0], [44.5, 675.0], [44.6, 676.0], [44.7, 676.0], [44.8, 677.0], [44.9, 677.0], [45.0, 678.0], [45.1, 678.0], [45.2, 679.0], [45.3, 679.0], [45.4, 680.0], [45.5, 680.0], [45.6, 680.0], [45.7, 680.0], [45.8, 681.0], [45.9, 682.0], [46.0, 682.0], [46.1, 683.0], [46.2, 683.0], [46.3, 683.0], [46.4, 684.0], [46.5, 684.0], [46.6, 685.0], [46.7, 685.0], [46.8, 686.0], [46.9, 686.0], [47.0, 687.0], [47.1, 687.0], [47.2, 688.0], [47.3, 688.0], [47.4, 689.0], [47.5, 689.0], [47.6, 689.0], [47.7, 690.0], [47.8, 691.0], [47.9, 691.0], [48.0, 692.0], [48.1, 692.0], [48.2, 692.0], [48.3, 692.0], [48.4, 693.0], [48.5, 693.0], [48.6, 694.0], [48.7, 694.0], [48.8, 694.0], [48.9, 694.0], [49.0, 695.0], [49.1, 695.0], [49.2, 696.0], [49.3, 696.0], [49.4, 697.0], [49.5, 697.0], [49.6, 698.0], [49.7, 698.0], [49.8, 699.0], [49.9, 699.0], [50.0, 699.0], [50.1, 700.0], [50.2, 700.0], [50.3, 701.0], [50.4, 701.0], [50.5, 701.0], [50.6, 702.0], [50.7, 702.0], [50.8, 703.0], [50.9, 703.0], [51.0, 704.0], [51.1, 704.0], [51.2, 705.0], [51.3, 705.0], [51.4, 706.0], [51.5, 706.0], [51.6, 707.0], [51.7, 707.0], [51.8, 707.0], [51.9, 708.0], [52.0, 708.0], [52.1, 709.0], [52.2, 710.0], [52.3, 710.0], [52.4, 711.0], [52.5, 711.0], [52.6, 712.0], [52.7, 712.0], [52.8, 713.0], [52.9, 713.0], [53.0, 713.0], [53.1, 713.0], [53.2, 714.0], [53.3, 714.0], [53.4, 715.0], [53.5, 715.0], [53.6, 716.0], [53.7, 716.0], [53.8, 716.0], [53.9, 717.0], [54.0, 717.0], [54.1, 717.0], [54.2, 718.0], [54.3, 719.0], [54.4, 719.0], [54.5, 719.0], [54.6, 720.0], [54.7, 721.0], [54.8, 721.0], [54.9, 722.0], [55.0, 722.0], [55.1, 723.0], [55.2, 723.0], [55.3, 723.0], [55.4, 724.0], [55.5, 724.0], [55.6, 724.0], [55.7, 725.0], [55.8, 726.0], [55.9, 726.0], [56.0, 726.0], [56.1, 727.0], [56.2, 727.0], [56.3, 728.0], [56.4, 728.0], [56.5, 729.0], [56.6, 730.0], [56.7, 730.0], [56.8, 731.0], [56.9, 731.0], [57.0, 732.0], [57.1, 732.0], [57.2, 733.0], [57.3, 733.0], [57.4, 734.0], [57.5, 734.0], [57.6, 734.0], [57.7, 734.0], [57.8, 735.0], [57.9, 735.0], [58.0, 736.0], [58.1, 737.0], [58.2, 737.0], [58.3, 738.0], [58.4, 739.0], [58.5, 739.0], [58.6, 739.0], [58.7, 740.0], [58.8, 740.0], [58.9, 740.0], [59.0, 741.0], [59.1, 741.0], [59.2, 741.0], [59.3, 742.0], [59.4, 742.0], [59.5, 743.0], [59.6, 743.0], [59.7, 743.0], [59.8, 744.0], [59.9, 745.0], [60.0, 745.0], [60.1, 746.0], [60.2, 746.0], [60.3, 747.0], [60.4, 747.0], [60.5, 747.0], [60.6, 748.0], [60.7, 748.0], [60.8, 749.0], [60.9, 749.0], [61.0, 750.0], [61.1, 751.0], [61.2, 751.0], [61.3, 752.0], [61.4, 752.0], [61.5, 753.0], [61.6, 753.0], [61.7, 754.0], [61.8, 754.0], [61.9, 755.0], [62.0, 755.0], [62.1, 756.0], [62.2, 756.0], [62.3, 757.0], [62.4, 757.0], [62.5, 758.0], [62.6, 758.0], [62.7, 759.0], [62.8, 759.0], [62.9, 760.0], [63.0, 760.0], [63.1, 761.0], [63.2, 761.0], [63.3, 762.0], [63.4, 762.0], [63.5, 763.0], [63.6, 763.0], [63.7, 764.0], [63.8, 765.0], [63.9, 766.0], [64.0, 766.0], [64.1, 767.0], [64.2, 768.0], [64.3, 768.0], [64.4, 769.0], [64.5, 769.0], [64.6, 770.0], [64.7, 771.0], [64.8, 771.0], [64.9, 771.0], [65.0, 772.0], [65.1, 773.0], [65.2, 773.0], [65.3, 773.0], [65.4, 774.0], [65.5, 775.0], [65.6, 775.0], [65.7, 776.0], [65.8, 777.0], [65.9, 777.0], [66.0, 777.0], [66.1, 778.0], [66.2, 778.0], [66.3, 779.0], [66.4, 780.0], [66.5, 780.0], [66.6, 781.0], [66.7, 781.0], [66.8, 781.0], [66.9, 782.0], [67.0, 783.0], [67.1, 783.0], [67.2, 783.0], [67.3, 784.0], [67.4, 784.0], [67.5, 785.0], [67.6, 786.0], [67.7, 786.0], [67.8, 786.0], [67.9, 787.0], [68.0, 787.0], [68.1, 788.0], [68.2, 788.0], [68.3, 788.0], [68.4, 789.0], [68.5, 789.0], [68.6, 790.0], [68.7, 790.0], [68.8, 791.0], [68.9, 791.0], [69.0, 791.0], [69.1, 792.0], [69.2, 792.0], [69.3, 793.0], [69.4, 793.0], [69.5, 794.0], [69.6, 794.0], [69.7, 794.0], [69.8, 795.0], [69.9, 795.0], [70.0, 796.0], [70.1, 796.0], [70.2, 796.0], [70.3, 797.0], [70.4, 797.0], [70.5, 797.0], [70.6, 798.0], [70.7, 798.0], [70.8, 798.0], [70.9, 799.0], [71.0, 799.0], [71.1, 799.0], [71.2, 800.0], [71.3, 800.0], [71.4, 800.0], [71.5, 801.0], [71.6, 801.0], [71.7, 802.0], [71.8, 802.0], [71.9, 803.0], [72.0, 803.0], [72.1, 803.0], [72.2, 804.0], [72.3, 805.0], [72.4, 805.0], [72.5, 805.0], [72.6, 805.0], [72.7, 806.0], [72.8, 806.0], [72.9, 807.0], [73.0, 807.0], [73.1, 808.0], [73.2, 808.0], [73.3, 809.0], [73.4, 809.0], [73.5, 810.0], [73.6, 810.0], [73.7, 811.0], [73.8, 811.0], [73.9, 812.0], [74.0, 813.0], [74.1, 813.0], [74.2, 813.0], [74.3, 814.0], [74.4, 815.0], [74.5, 815.0], [74.6, 816.0], [74.7, 816.0], [74.8, 817.0], [74.9, 817.0], [75.0, 817.0], [75.1, 818.0], [75.2, 818.0], [75.3, 819.0], [75.4, 819.0], [75.5, 820.0], [75.6, 820.0], [75.7, 821.0], [75.8, 821.0], [75.9, 822.0], [76.0, 822.0], [76.1, 823.0], [76.2, 823.0], [76.3, 824.0], [76.4, 824.0], [76.5, 825.0], [76.6, 825.0], [76.7, 826.0], [76.8, 826.0], [76.9, 827.0], [77.0, 827.0], [77.1, 828.0], [77.2, 828.0], [77.3, 829.0], [77.4, 829.0], [77.5, 830.0], [77.6, 830.0], [77.7, 830.0], [77.8, 831.0], [77.9, 831.0], [78.0, 832.0], [78.1, 832.0], [78.2, 833.0], [78.3, 833.0], [78.4, 834.0], [78.5, 834.0], [78.6, 835.0], [78.7, 835.0], [78.8, 836.0], [78.9, 836.0], [79.0, 837.0], [79.1, 837.0], [79.2, 838.0], [79.3, 838.0], [79.4, 839.0], [79.5, 839.0], [79.6, 840.0], [79.7, 840.0], [79.8, 840.0], [79.9, 841.0], [80.0, 841.0], [80.1, 842.0], [80.2, 842.0], [80.3, 843.0], [80.4, 843.0], [80.5, 844.0], [80.6, 844.0], [80.7, 845.0], [80.8, 846.0], [80.9, 846.0], [81.0, 847.0], [81.1, 847.0], [81.2, 848.0], [81.3, 848.0], [81.4, 849.0], [81.5, 849.0], [81.6, 850.0], [81.7, 850.0], [81.8, 851.0], [81.9, 852.0], [82.0, 852.0], [82.1, 853.0], [82.2, 853.0], [82.3, 854.0], [82.4, 855.0], [82.5, 855.0], [82.6, 856.0], [82.7, 856.0], [82.8, 857.0], [82.9, 858.0], [83.0, 858.0], [83.1, 859.0], [83.2, 859.0], [83.3, 860.0], [83.4, 860.0], [83.5, 861.0], [83.6, 861.0], [83.7, 862.0], [83.8, 863.0], [83.9, 863.0], [84.0, 863.0], [84.1, 864.0], [84.2, 865.0], [84.3, 865.0], [84.4, 866.0], [84.5, 867.0], [84.6, 867.0], [84.7, 868.0], [84.8, 868.0], [84.9, 869.0], [85.0, 869.0], [85.1, 870.0], [85.2, 871.0], [85.3, 871.0], [85.4, 872.0], [85.5, 873.0], [85.6, 873.0], [85.7, 874.0], [85.8, 874.0], [85.9, 875.0], [86.0, 875.0], [86.1, 876.0], [86.2, 877.0], [86.3, 877.0], [86.4, 878.0], [86.5, 878.0], [86.6, 879.0], [86.7, 880.0], [86.8, 880.0], [86.9, 880.0], [87.0, 881.0], [87.1, 882.0], [87.2, 882.0], [87.3, 883.0], [87.4, 884.0], [87.5, 885.0], [87.6, 885.0], [87.7, 886.0], [87.8, 887.0], [87.9, 887.0], [88.0, 889.0], [88.1, 889.0], [88.2, 890.0], [88.3, 891.0], [88.4, 891.0], [88.5, 893.0], [88.6, 893.0], [88.7, 895.0], [88.8, 896.0], [88.9, 896.0], [89.0, 897.0], [89.1, 898.0], [89.2, 900.0], [89.3, 901.0], [89.4, 902.0], [89.5, 903.0], [89.6, 903.0], [89.7, 905.0], [89.8, 906.0], [89.9, 906.0], [90.0, 908.0], [90.1, 910.0], [90.2, 911.0], [90.3, 912.0], [90.4, 913.0], [90.5, 914.0], [90.6, 915.0], [90.7, 916.0], [90.8, 918.0], [90.9, 918.0], [91.0, 920.0], [91.1, 921.0], [91.2, 922.0], [91.3, 923.0], [91.4, 924.0], [91.5, 925.0], [91.6, 926.0], [91.7, 927.0], [91.8, 929.0], [91.9, 930.0], [92.0, 931.0], [92.1, 933.0], [92.2, 934.0], [92.3, 935.0], [92.4, 935.0], [92.5, 937.0], [92.6, 938.0], [92.7, 939.0], [92.8, 940.0], [92.9, 942.0], [93.0, 943.0], [93.1, 944.0], [93.2, 945.0], [93.3, 946.0], [93.4, 947.0], [93.5, 949.0], [93.6, 951.0], [93.7, 952.0], [93.8, 954.0], [93.9, 956.0], [94.0, 957.0], [94.1, 960.0], [94.2, 962.0], [94.3, 965.0], [94.4, 967.0], [94.5, 969.0], [94.6, 971.0], [94.7, 972.0], [94.8, 974.0], [94.9, 975.0], [95.0, 979.0], [95.1, 981.0], [95.2, 983.0], [95.3, 987.0], [95.4, 989.0], [95.5, 990.0], [95.6, 992.0], [95.7, 995.0], [95.8, 1000.0], [95.9, 1002.0], [96.0, 1004.0], [96.1, 1007.0], [96.2, 1010.0], [96.3, 1012.0], [96.4, 1014.0], [96.5, 1017.0], [96.6, 1022.0], [96.7, 1025.0], [96.8, 1028.0], [96.9, 1030.0], [97.0, 1033.0], [97.1, 1036.0], [97.2, 1038.0], [97.3, 1042.0], [97.4, 1044.0], [97.5, 1048.0], [97.6, 1052.0], [97.7, 1056.0], [97.8, 1058.0], [97.9, 1064.0], [98.0, 1069.0], [98.1, 1077.0], [98.2, 1086.0], [98.3, 1092.0], [98.4, 1100.0], [98.5, 1107.0], [98.6, 1116.0], [98.7, 1124.0], [98.8, 1131.0], [98.9, 1139.0], [99.0, 1143.0], [99.1, 1155.0], [99.2, 1163.0], [99.3, 1172.0], [99.4, 1181.0], [99.5, 1195.0], [99.6, 1209.0], [99.7, 1251.0], [99.8, 1306.0], [99.9, 1489.0]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 100.0, "title": "Response Time Percentiles"}},
        getOptions: function() {
            return {
                series: {
                    points: { show: false }
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentiles'
                },
                xaxis: {
                    tickDecimals: 1,
                    axisLabel: "Percentiles",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Percentile value in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : %x.2 percentile was %y ms"
                },
                selection: { mode: "xy" },
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentiles"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesPercentiles"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesPercentiles"), dataset, prepareOverviewOptions(options));
        }
};

/**
 * @param elementId Id of element where we display message
 */
function setEmptyGraph(elementId) {
    $(function() {
        $(elementId).text("No graph series with filter="+seriesFilter);
    });
}

// Response times percentiles
function refreshResponseTimePercentiles() {
    var infos = responseTimePercentilesInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimePercentiles");
        return;
    }
    if (isGraph($("#flotResponseTimesPercentiles"))){
        infos.createGraph();
    } else {
        var choiceContainer = $("#choicesResponseTimePercentiles");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesPercentiles", "#overviewResponseTimesPercentiles");
        $('#bodyResponseTimePercentiles .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimeDistributionInfos = {
        data: {"result": {"minY": 1.0, "minX": 0.0, "maxY": 1741.0, "series": [{"data": [[0.0, 8.0], [600.0, 1712.0], [700.0, 1741.0], [800.0, 1482.0], [200.0, 61.0], [900.0, 546.0], [1000.0, 214.0], [1100.0, 94.0], [300.0, 96.0], [1200.0, 21.0], [1300.0, 6.0], [1400.0, 3.0], [1500.0, 3.0], [100.0, 74.0], [400.0, 694.0], [1600.0, 3.0], [1700.0, 1.0], [1800.0, 1.0], [500.0, 1477.0]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 100, "maxX": 1800.0, "title": "Response Time Distribution"}},
        getOptions: function() {
            var granularity = this.data.result.granularity;
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    barWidth: this.data.result.granularity
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " responses for " + label + " were between " + xval + " and " + (xval + granularity) + " ms";
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimeDistribution"), prepareData(data.result.series, $("#choicesResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshResponseTimeDistribution() {
    var infos = responseTimeDistributionInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeDistribution");
        return;
    }
    if (isGraph($("#flotResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var syntheticResponseTimeDistributionInfos = {
        data: {"result": {"minY": 8.0, "minX": 0.0, "ticks": [[0, "Requests having \nresponse time <= 500ms"], [1, "Requests having \nresponse time > 500ms and <= 1,500ms"], [2, "Requests having \nresponse time > 1,500ms"], [3, "Requests in error"]], "maxY": 7283.0, "series": [{"data": [[0.0, 946.0]], "color": "#9ACD32", "isOverall": false, "label": "Requests having \nresponse time <= 500ms", "isController": false}, {"data": [[1.0, 7283.0]], "color": "yellow", "isOverall": false, "label": "Requests having \nresponse time > 500ms and <= 1,500ms", "isController": false}, {"data": [[2.0, 8.0]], "color": "orange", "isOverall": false, "label": "Requests having \nresponse time > 1,500ms", "isController": false}, {"data": [], "color": "#FF6347", "isOverall": false, "label": "Requests in error", "isController": false}], "supportsControllersDiscrimination": false, "maxX": 2.0, "title": "Synthetic Response Times Distribution"}},
        getOptions: function() {
            return {
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendSyntheticResponseTimeDistribution'
                },
                xaxis:{
                    axisLabel: "Response times ranges",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                    tickLength:0,
                    min:-0.5,
                    max:3.5
                },
                yaxis: {
                    axisLabel: "Number of responses",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                bars : {
                    show: true,
                    align: "center",
                    barWidth: 0.25,
                    fill:.75
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: function(label, xval, yval, flotItem){
                        return yval + " " + label;
                    }
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var options = this.getOptions();
            prepareOptions(options, data);
            options.xaxis.ticks = data.result.ticks;
            $.plot($("#flotSyntheticResponseTimeDistribution"), prepareData(data.result.series, $("#choicesSyntheticResponseTimeDistribution")), options);
        }

};

// Response time distribution
function refreshSyntheticResponseTimeDistribution() {
    var infos = syntheticResponseTimeDistributionInfos;
    prepareSeries(infos.data, true);
    if (isGraph($("#flotSyntheticResponseTimeDistribution"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        $('#footerSyntheticResponseTimeDistribution .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var activeThreadsOverTimeInfos = {
        data: {"result": {"minY": 47.161290322580605, "minX": 1.7968383E12, "maxY": 50.0, "series": [{"data": [[1.7968383E12, 47.161290322580605], [1.79683842E12, 47.639691714836225], [1.79683836E12, 50.0]], "isOverall": false, "label": "load", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79683842E12, "title": "Active Threads Over Time"}},
        getOptions: function() {
            return {
                series: {
                    stack: true,
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 6,
                    show: true,
                    container: '#legendActiveThreadsOverTime'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                selection: {
                    mode: 'xy'
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : At %x there were %y active threads"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesActiveThreadsOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotActiveThreadsOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewActiveThreadsOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Active Threads Over Time
function refreshActiveThreadsOverTime(fixTimestamps) {
    var infos = activeThreadsOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotActiveThreadsOverTime"))) {
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesActiveThreadsOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotActiveThreadsOverTime", "#overviewActiveThreadsOverTime");
        $('#footerActiveThreadsOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var timeVsThreadsInfos = {
        data: {"result": {"minY": 171.5, "minX": 1.0, "maxY": 859.8181818181819, "series": [{"data": [[2.0, 756.0], [3.0, 759.0], [4.0, 732.0], [5.0, 711.0], [6.0, 707.0], [7.0, 694.0], [8.0, 692.0], [9.0, 716.5], [10.0, 498.90000000000003], [11.0, 285.11111111111114], [12.0, 220.76923076923077], [13.0, 171.5], [14.0, 214.0], [15.0, 281.20000000000005], [16.0, 304.6428571428571], [17.0, 335.1428571428571], [18.0, 448.8], [19.0, 305.52941176470586], [20.0, 263.42105263157896], [21.0, 249.50000000000003], [22.0, 248.94736842105263], [23.0, 344.76923076923083], [24.0, 408.25], [25.0, 475.99999999999994], [26.0, 420.08333333333337], [27.0, 405.4117647058824], [28.0, 413.38461538461536], [29.0, 415.5882352941177], [30.0, 475.25], [31.0, 586.888888888889], [32.0, 559.4117647058823], [33.0, 509.3076923076923], [34.0, 478.1818181818182], [35.0, 572.4000000000001], [36.0, 714.625], [37.0, 684.2], [38.0, 859.8181818181819], [39.0, 833.3571428571429], [40.0, 690.5555555555555], [41.0, 506.47058823529414], [42.0, 504.3529411764706], [43.0, 545.4444444444445], [44.0, 685.5454545454545], [45.0, 683.7222222222222], [46.0, 635.9], [47.0, 526.1333333333333], [48.0, 580.7142857142858], [49.0, 618.75], [50.0, 715.298792364628], [1.0, 757.0]], "isOverall": false, "label": "track", "isController": false}, {"data": [[48.64404516207344, 699.3410222168268]], "isOverall": false, "label": "track-Aggregated", "isController": false}], "supportsControllersDiscrimination": true, "maxX": 50.0, "title": "Time VS Threads"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    axisLabel: "Number of active threads",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response times in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: { noColumns: 2,show: true, container: '#legendTimeVsThreads' },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s: At %x.2 active threads, Average response time was %y.2 ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesTimeVsThreads"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotTimesVsThreads"), dataset, options);
            // setup overview
            $.plot($("#overviewTimesVsThreads"), dataset, prepareOverviewOptions(options));
        }
};

// Time vs threads
function refreshTimeVsThreads(){
    var infos = timeVsThreadsInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTimeVsThreads");
        return;
    }
    if(isGraph($("#flotTimesVsThreads"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTimeVsThreads");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTimesVsThreads", "#overviewTimesVsThreads");
        $('#footerTimeVsThreads .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var bytesThroughputOverTimeInfos = {
        data : {"result": {"minY": 1513.75, "minX": 1.7968383E12, "maxY": 575242.8833333333, "series": [{"data": [[1.7968383E12, 478077.35], [1.79683842E12, 70834.35], [1.79683836E12, 575242.8833333333]], "isOverall": false, "label": "Bytes received per second", "isController": false}, {"data": [[1.7968383E12, 10217.083333333334], [1.79683842E12, 1513.75], [1.79683836E12, 12293.75]], "isOverall": false, "label": "Bytes sent per second", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79683842E12, "title": "Bytes Throughput Over Time"}},
        getOptions : function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity) ,
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Bytes / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendBytesThroughputOverTime'
                },
                selection: {
                    mode: "xy"
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y"
                }
            };
        },
        createGraph : function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesBytesThroughputOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotBytesThroughputOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewBytesThroughputOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Bytes throughput Over Time
function refreshBytesThroughputOverTime(fixTimestamps) {
    var infos = bytesThroughputOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotBytesThroughputOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesBytesThroughputOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotBytesThroughputOverTime", "#overviewBytesThroughputOverTime");
        $('#footerBytesThroughputOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var responseTimesOverTimeInfos = {
        data: {"result": {"minY": 671.5954895803604, "minX": 1.7968383E12, "maxY": 793.1098265895956, "series": [{"data": [[1.7968383E12, 671.5954895803604], [1.79683842E12, 793.1098265895956], [1.79683836E12, 710.8538552787661]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79683842E12, "title": "Response Time Over Time"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average response time was %y ms"
                }
            };
        },
        createGraph: function() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Times Over Time
function refreshResponseTimeOverTime(fixTimestamps) {
    var infos = responseTimesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyResponseTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotResponseTimesOverTime"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimesOverTime", "#overviewResponseTimesOverTime");
        $('#footerResponseTimesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var latenciesOverTimeInfos = {
        data: {"result": {"minY": 671.5381101912642, "minX": 1.7968383E12, "maxY": 793.1021194605013, "series": [{"data": [[1.7968383E12, 671.5381101912642], [1.79683842E12, 793.1021194605013], [1.79683836E12, 710.8429418742595]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79683842E12, "title": "Latencies Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average response latencies in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendLatenciesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average latency was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesLatenciesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotLatenciesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewLatenciesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Latencies Over Time
function refreshLatenciesOverTime(fixTimestamps) {
    var infos = latenciesOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyLatenciesOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotLatenciesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesLatenciesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotLatenciesOverTime", "#overviewLatenciesOverTime");
        $('#footerLatenciesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var connectTimeOverTimeInfos = {
        data: {"result": {"minY": 0.0, "minX": 1.7968383E12, "maxY": 6.8564650059312156, "series": [{"data": [[1.7968383E12, 5.2260919212103625], [1.79683842E12, 0.0], [1.79683836E12, 6.8564650059312156]], "isOverall": false, "label": "track", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79683842E12, "title": "Connect Time Over Time"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getConnectTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Average Connect Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendConnectTimeOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Average connect time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesConnectTimeOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotConnectTimeOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewConnectTimeOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Connect Time Over Time
function refreshConnectTimeOverTime(fixTimestamps) {
    var infos = connectTimeOverTimeInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyConnectTimeOverTime");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotConnectTimeOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesConnectTimeOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotConnectTimeOverTime", "#overviewConnectTimeOverTime");
        $('#footerConnectTimeOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var responseTimePercentilesOverTimeInfos = {
        data: {"result": {"minY": 39.0, "minX": 1.7968383E12, "maxY": 1852.0, "series": [{"data": [[1.7968383E12, 1324.0], [1.79683842E12, 1167.0], [1.79683836E12, 1852.0]], "isOverall": false, "label": "Max", "isController": false}, {"data": [[1.7968383E12, 891.0], [1.79683842E12, 974.0], [1.79683836E12, 900.0]], "isOverall": false, "label": "90th percentile", "isController": false}, {"data": [[1.7968383E12, 1172.0], [1.79683842E12, 1150.9999999999998], [1.79683836E12, 1098.2000000000007]], "isOverall": false, "label": "99th percentile", "isController": false}, {"data": [[1.7968383E12, 971.0], [1.79683842E12, 1040.0], [1.79683836E12, 972.1999999999998]], "isOverall": false, "label": "95th percentile", "isController": false}, {"data": [[1.7968383E12, 39.0], [1.79683842E12, 529.0], [1.79683836E12, 359.0]], "isOverall": false, "label": "Min", "isController": false}, {"data": [[1.7968383E12, 675.0], [1.79683842E12, 816.0], [1.79683836E12, 710.0]], "isOverall": false, "label": "Median", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79683842E12, "title": "Response Time Percentiles Over Time (successful requests only)"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true,
                        fill: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Response Time in ms",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: '#legendResponseTimePercentilesOverTime'
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s : at %x Response time was %y ms"
                }
            };
        },
        createGraph: function () {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesResponseTimePercentilesOverTime"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotResponseTimePercentilesOverTime"), dataset, options);
            // setup overview
            $.plot($("#overviewResponseTimePercentilesOverTime"), dataset, prepareOverviewOptions(options));
        }
};

// Response Time Percentiles Over Time
function refreshResponseTimePercentilesOverTime(fixTimestamps) {
    var infos = responseTimePercentilesOverTimeInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotResponseTimePercentilesOverTime"))) {
        infos.createGraph();
    }else {
        var choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimePercentilesOverTime", "#overviewResponseTimePercentilesOverTime");
        $('#footerResponseTimePercentilesOverTime .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var responseTimeVsRequestInfos = {
    data: {"result": {"minY": 444.0, "minX": 9.0, "maxY": 1101.0, "series": [{"data": [[41.0, 593.0], [43.0, 820.0], [45.0, 616.0], [48.0, 1101.0], [51.0, 947.0], [50.0, 814.5], [52.0, 1040.0], [54.0, 886.5], [55.0, 922.0], [57.0, 709.0], [56.0, 881.0], [59.0, 674.5], [58.0, 897.0], [60.0, 786.0], [61.0, 807.0], [62.0, 755.0], [63.0, 808.5], [67.0, 663.0], [64.0, 711.0], [66.0, 864.0], [70.0, 723.5], [71.0, 686.0], [69.0, 763.0], [68.0, 754.5], [72.0, 651.0], [73.0, 635.0], [75.0, 710.0], [78.0, 664.0], [79.0, 632.0], [76.0, 536.5], [80.0, 649.0], [81.0, 553.0], [82.0, 565.0], [84.0, 567.0], [87.0, 604.0], [86.0, 685.5], [90.0, 821.5], [89.0, 616.5], [91.0, 506.0], [94.0, 550.0], [92.0, 565.0], [95.0, 564.0], [97.0, 544.0], [101.0, 510.0], [103.0, 543.0], [112.0, 444.0], [9.0, 711.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 112.0, "title": "Response Time Vs Request"}},
    getOptions: function() {
        return {
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Response Time in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: {
                noColumns: 2,
                show: true,
                container: '#legendResponseTimeVsRequest'
            },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median response time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesResponseTimeVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotResponseTimeVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewResponseTimeVsRequest"), dataset, prepareOverviewOptions(options));

    }
};

// Response Time vs Request
function refreshResponseTimeVsRequest() {
    var infos = responseTimeVsRequestInfos;
    prepareSeries(infos.data);
    if (isGraph($("#flotResponseTimeVsRequest"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesResponseTimeVsRequest");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotResponseTimeVsRequest", "#overviewResponseTimeVsRequest");
        $('#footerResponseRimeVsRequest .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};


var latenciesVsRequestInfos = {
    data: {"result": {"minY": 444.0, "minX": 9.0, "maxY": 1101.0, "series": [{"data": [[41.0, 593.0], [43.0, 820.0], [45.0, 616.0], [48.0, 1101.0], [51.0, 947.0], [50.0, 814.5], [52.0, 1039.5], [54.0, 886.5], [55.0, 922.0], [57.0, 709.0], [56.0, 881.0], [59.0, 674.5], [58.0, 897.0], [60.0, 786.0], [61.0, 807.0], [62.0, 755.0], [63.0, 808.5], [67.0, 663.0], [64.0, 711.0], [66.0, 864.0], [70.0, 723.5], [71.0, 686.0], [69.0, 763.0], [68.0, 754.5], [72.0, 651.0], [73.0, 635.0], [75.0, 710.0], [78.0, 664.0], [79.0, 632.0], [76.0, 536.5], [80.0, 649.0], [81.0, 553.0], [82.0, 565.0], [84.0, 567.0], [87.0, 604.0], [86.0, 685.5], [90.0, 821.5], [89.0, 616.5], [91.0, 506.0], [94.0, 550.0], [92.0, 565.0], [95.0, 564.0], [97.0, 544.0], [101.0, 510.0], [103.0, 543.0], [112.0, 444.0], [9.0, 711.0]], "isOverall": false, "label": "Successes", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 1000, "maxX": 112.0, "title": "Latencies Vs Request"}},
    getOptions: function() {
        return{
            series: {
                lines: {
                    show: false
                },
                points: {
                    show: true
                }
            },
            xaxis: {
                axisLabel: "Global number of requests per second",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            yaxis: {
                axisLabel: "Median Latency in ms",
                axisLabelUseCanvas: true,
                axisLabelFontSizePixels: 12,
                axisLabelFontFamily: 'Verdana, Arial',
                axisLabelPadding: 20,
            },
            legend: { noColumns: 2,show: true, container: '#legendLatencyVsRequest' },
            selection: {
                mode: 'xy'
            },
            grid: {
                hoverable: true // IMPORTANT! this is needed for tooltip to work
            },
            tooltip: true,
            tooltipOpts: {
                content: "%s : Median Latency time at %x req/s was %y ms"
            },
            colors: ["#9ACD32", "#FF6347"]
        };
    },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesLatencyVsRequest"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotLatenciesVsRequest"), dataset, options);
        // setup overview
        $.plot($("#overviewLatenciesVsRequest"), dataset, prepareOverviewOptions(options));
    }
};

// Latencies vs Request
function refreshLatenciesVsRequest() {
        var infos = latenciesVsRequestInfos;
        prepareSeries(infos.data);
        if(isGraph($("#flotLatenciesVsRequest"))){
            infos.createGraph();
        }else{
            var choiceContainer = $("#choicesLatencyVsRequest");
            createLegend(choiceContainer, infos);
            infos.createGraph();
            setGraphZoomable("#flotLatenciesVsRequest", "#overviewLatenciesVsRequest");
            $('#footerLatenciesVsRequest .legendColorBox > div').each(function(i){
                $(this).clone().prependTo(choiceContainer.find("li").eq(i));
            });
        }
};

var hitsPerSecondInfos = {
        data: {"result": {"minY": 7.816666666666666, "minX": 1.7968383E12, "maxY": 70.25, "series": [{"data": [[1.7968383E12, 59.21666666666667], [1.79683842E12, 7.816666666666666], [1.79683836E12, 70.25]], "isOverall": false, "label": "hitsPerSecond", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79683842E12, "title": "Hits Per Second"}},
        getOptions: function() {
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of hits / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendHitsPerSecond"
                },
                selection: {
                    mode : 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y.2 hits/sec"
                }
            };
        },
        createGraph: function createGraph() {
            var data = this.data;
            var dataset = prepareData(data.result.series, $("#choicesHitsPerSecond"));
            var options = this.getOptions();
            prepareOptions(options, data);
            $.plot($("#flotHitsPerSecond"), dataset, options);
            // setup overview
            $.plot($("#overviewHitsPerSecond"), dataset, prepareOverviewOptions(options));
        }
};

// Hits per second
function refreshHitsPerSecond(fixTimestamps) {
    var infos = hitsPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if (isGraph($("#flotHitsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesHitsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotHitsPerSecond", "#overviewHitsPerSecond");
        $('#footerHitsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
}

var codesPerSecondInfos = {
        data: {"result": {"minY": 8.65, "minX": 1.7968383E12, "maxY": 70.25, "series": [{"data": [[1.7968383E12, 58.38333333333333], [1.79683842E12, 8.65], [1.79683836E12, 70.25]], "isOverall": false, "label": "200", "isController": false}], "supportsControllersDiscrimination": false, "granularity": 60000, "maxX": 1.79683842E12, "title": "Codes Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of responses / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendCodesPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "Number of Response Codes %s at %x was %y.2 responses / sec"
                }
            };
        },
    createGraph: function() {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesCodesPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotCodesPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewCodesPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Codes per second
function refreshCodesPerSecond(fixTimestamps) {
    var infos = codesPerSecondInfos;
    prepareSeries(infos.data);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotCodesPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesCodesPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotCodesPerSecond", "#overviewCodesPerSecond");
        $('#footerCodesPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var transactionsPerSecondInfos = {
        data: {"result": {"minY": 8.65, "minX": 1.7968383E12, "maxY": 70.25, "series": [{"data": [[1.7968383E12, 58.38333333333333], [1.79683842E12, 8.65], [1.79683836E12, 70.25]], "isOverall": false, "label": "track-success", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79683842E12, "title": "Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTransactionsPerSecond"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                }
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTransactionsPerSecond"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTransactionsPerSecond"), dataset, options);
        // setup overview
        $.plot($("#overviewTransactionsPerSecond"), dataset, prepareOverviewOptions(options));
    }
};

// Transactions per second
function refreshTransactionsPerSecond(fixTimestamps) {
    var infos = transactionsPerSecondInfos;
    prepareSeries(infos.data);
    if(infos.data.result.series.length == 0) {
        setEmptyGraph("#bodyTransactionsPerSecond");
        return;
    }
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotTransactionsPerSecond"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTransactionsPerSecond");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTransactionsPerSecond", "#overviewTransactionsPerSecond");
        $('#footerTransactionsPerSecond .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

var totalTPSInfos = {
        data: {"result": {"minY": 8.65, "minX": 1.7968383E12, "maxY": 70.25, "series": [{"data": [[1.7968383E12, 58.38333333333333], [1.79683842E12, 8.65], [1.79683836E12, 70.25]], "isOverall": false, "label": "Transaction-success", "isController": false}, {"data": [], "isOverall": false, "label": "Transaction-failure", "isController": false}], "supportsControllersDiscrimination": true, "granularity": 60000, "maxX": 1.79683842E12, "title": "Total Transactions Per Second"}},
        getOptions: function(){
            return {
                series: {
                    lines: {
                        show: true
                    },
                    points: {
                        show: true
                    }
                },
                xaxis: {
                    mode: "time",
                    timeformat: getTimeFormat(this.data.result.granularity),
                    axisLabel: getElapsedTimeLabel(this.data.result.granularity),
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20,
                },
                yaxis: {
                    axisLabel: "Number of transactions / sec",
                    axisLabelUseCanvas: true,
                    axisLabelFontSizePixels: 12,
                    axisLabelFontFamily: 'Verdana, Arial',
                    axisLabelPadding: 20
                },
                legend: {
                    noColumns: 2,
                    show: true,
                    container: "#legendTotalTPS"
                },
                selection: {
                    mode: 'xy'
                },
                grid: {
                    hoverable: true // IMPORTANT! this is needed for tooltip to
                                    // work
                },
                tooltip: true,
                tooltipOpts: {
                    content: "%s at %x was %y transactions / sec"
                },
                colors: ["#9ACD32", "#FF6347"]
            };
        },
    createGraph: function () {
        var data = this.data;
        var dataset = prepareData(data.result.series, $("#choicesTotalTPS"));
        var options = this.getOptions();
        prepareOptions(options, data);
        $.plot($("#flotTotalTPS"), dataset, options);
        // setup overview
        $.plot($("#overviewTotalTPS"), dataset, prepareOverviewOptions(options));
    }
};

// Total Transactions per second
function refreshTotalTPS(fixTimestamps) {
    var infos = totalTPSInfos;
    // We want to ignore seriesFilter
    prepareSeries(infos.data, false, true);
    if(fixTimestamps) {
        fixTimeStamps(infos.data.result.series, 7200000);
    }
    if(isGraph($("#flotTotalTPS"))){
        infos.createGraph();
    }else{
        var choiceContainer = $("#choicesTotalTPS");
        createLegend(choiceContainer, infos);
        infos.createGraph();
        setGraphZoomable("#flotTotalTPS", "#overviewTotalTPS");
        $('#footerTotalTPS .legendColorBox > div').each(function(i){
            $(this).clone().prependTo(choiceContainer.find("li").eq(i));
        });
    }
};

// Collapse the graph matching the specified DOM element depending the collapsed
// status
function collapse(elem, collapsed){
    if(collapsed){
        $(elem).parent().find(".fa-chevron-up").removeClass("fa-chevron-up").addClass("fa-chevron-down");
    } else {
        $(elem).parent().find(".fa-chevron-down").removeClass("fa-chevron-down").addClass("fa-chevron-up");
        if (elem.id == "bodyBytesThroughputOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshBytesThroughputOverTime(true);
            }
            document.location.href="#bytesThroughputOverTime";
        } else if (elem.id == "bodyLatenciesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesOverTime(true);
            }
            document.location.href="#latenciesOverTime";
        } else if (elem.id == "bodyCustomGraph") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCustomGraph(true);
            }
            document.location.href="#responseCustomGraph";
        } else if (elem.id == "bodyConnectTimeOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshConnectTimeOverTime(true);
            }
            document.location.href="#connectTimeOverTime";
        } else if (elem.id == "bodyResponseTimePercentilesOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimePercentilesOverTime(true);
            }
            document.location.href="#responseTimePercentilesOverTime";
        } else if (elem.id == "bodyResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeDistribution();
            }
            document.location.href="#responseTimeDistribution" ;
        } else if (elem.id == "bodySyntheticResponseTimeDistribution") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshSyntheticResponseTimeDistribution();
            }
            document.location.href="#syntheticResponseTimeDistribution" ;
        } else if (elem.id == "bodyActiveThreadsOverTime") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshActiveThreadsOverTime(true);
            }
            document.location.href="#activeThreadsOverTime";
        } else if (elem.id == "bodyTimeVsThreads") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTimeVsThreads();
            }
            document.location.href="#timeVsThreads" ;
        } else if (elem.id == "bodyCodesPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshCodesPerSecond(true);
            }
            document.location.href="#codesPerSecond";
        } else if (elem.id == "bodyTransactionsPerSecond") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTransactionsPerSecond(true);
            }
            document.location.href="#transactionsPerSecond";
        } else if (elem.id == "bodyTotalTPS") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshTotalTPS(true);
            }
            document.location.href="#totalTPS";
        } else if (elem.id == "bodyResponseTimeVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshResponseTimeVsRequest();
            }
            document.location.href="#responseTimeVsRequest";
        } else if (elem.id == "bodyLatenciesVsRequest") {
            if (isGraph($(elem).find('.flot-chart-content')) == false) {
                refreshLatenciesVsRequest();
            }
            document.location.href="#latencyVsRequest";
        }
    }
}

/*
 * Activates or deactivates all series of the specified graph (represented by id parameter)
 * depending on checked argument.
 */
function toggleAll(id, checked){
    var placeholder = document.getElementById(id);

    var cases = $(placeholder).find(':checkbox');
    cases.prop('checked', checked);
    $(cases).parent().children().children().toggleClass("legend-disabled", !checked);

    var choiceContainer;
    if ( id == "choicesBytesThroughputOverTime"){
        choiceContainer = $("#choicesBytesThroughputOverTime");
        refreshBytesThroughputOverTime(false);
    } else if(id == "choicesResponseTimesOverTime"){
        choiceContainer = $("#choicesResponseTimesOverTime");
        refreshResponseTimeOverTime(false);
    }else if(id == "choicesResponseCustomGraph"){
        choiceContainer = $("#choicesResponseCustomGraph");
        refreshCustomGraph(false);
    } else if ( id == "choicesLatenciesOverTime"){
        choiceContainer = $("#choicesLatenciesOverTime");
        refreshLatenciesOverTime(false);
    } else if ( id == "choicesConnectTimeOverTime"){
        choiceContainer = $("#choicesConnectTimeOverTime");
        refreshConnectTimeOverTime(false);
    } else if ( id == "choicesResponseTimePercentilesOverTime"){
        choiceContainer = $("#choicesResponseTimePercentilesOverTime");
        refreshResponseTimePercentilesOverTime(false);
    } else if ( id == "choicesResponseTimePercentiles"){
        choiceContainer = $("#choicesResponseTimePercentiles");
        refreshResponseTimePercentiles();
    } else if(id == "choicesActiveThreadsOverTime"){
        choiceContainer = $("#choicesActiveThreadsOverTime");
        refreshActiveThreadsOverTime(false);
    } else if ( id == "choicesTimeVsThreads"){
        choiceContainer = $("#choicesTimeVsThreads");
        refreshTimeVsThreads();
    } else if ( id == "choicesSyntheticResponseTimeDistribution"){
        choiceContainer = $("#choicesSyntheticResponseTimeDistribution");
        refreshSyntheticResponseTimeDistribution();
    } else if ( id == "choicesResponseTimeDistribution"){
        choiceContainer = $("#choicesResponseTimeDistribution");
        refreshResponseTimeDistribution();
    } else if ( id == "choicesHitsPerSecond"){
        choiceContainer = $("#choicesHitsPerSecond");
        refreshHitsPerSecond(false);
    } else if(id == "choicesCodesPerSecond"){
        choiceContainer = $("#choicesCodesPerSecond");
        refreshCodesPerSecond(false);
    } else if ( id == "choicesTransactionsPerSecond"){
        choiceContainer = $("#choicesTransactionsPerSecond");
        refreshTransactionsPerSecond(false);
    } else if ( id == "choicesTotalTPS"){
        choiceContainer = $("#choicesTotalTPS");
        refreshTotalTPS(false);
    } else if ( id == "choicesResponseTimeVsRequest"){
        choiceContainer = $("#choicesResponseTimeVsRequest");
        refreshResponseTimeVsRequest();
    } else if ( id == "choicesLatencyVsRequest"){
        choiceContainer = $("#choicesLatencyVsRequest");
        refreshLatenciesVsRequest();
    }
    var color = checked ? "black" : "#818181";
    if(choiceContainer != null) {
        choiceContainer.find("label").each(function(){
            this.style.color = color;
        });
    }
}

